#!/usr/bin/env python3
"""离线检查 sc-site。仓库根目录运行 python3 scripts/check_site.py，Windows 可用 py -3。
从其他目录运行时传入脚本的完整路径。只读文件，不执行 JS，不访问外链。
退出码 0 表示通过，1 表示发现问题。展环可留空位，内嵌图片只检查格式前缀。
"""
import argparse
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
# 与 site/catalog.js 的栏目和 site/editor/editor.js 的保存校验保持一致。
RESERVED = set("home games fun self docs all resume about search tools scenes".split())
GROUPS = ("games", "fun", "self")
TYPES = ("doc", "video", "music", "project", "game", "repo")
IMAGE = re.compile(r"data:image/(?:png|jpeg|webp|avif|gif);base64,.", re.I)
VIDEO = re.compile(r"\.(mp4|webm)(?:[?#].*)?$", re.I)


def read_entries():
    raw = (ROOT / "content.js").read_text(encoding="utf-8-sig")
    m = re.fullmatch(r"\s*window\.entries\s*=\s*(\[.*\])\s*;?\s*", raw, re.S)
    if not m:
        raise ValueError("应为 window.entries = [ ... ];，数组须使用标准 JSON")
    try:
        return json.loads(m[1], parse_constant=reject_constant)
    except json.JSONDecodeError as exc:
        line = raw.count("\n", 0, m.start(1)) + exc.lineno
        raise ValueError(f"第 {line} 行 JSON 格式有误，请检查引号、逗号和括号") from None


def reject_constant(_):
    raise ValueError("JSON 中不能使用 NaN 或 Infinity")


def check_link(value, image=False, entry=False):
    """返回错误原因。仅检查路径部分，保留外链和本地 URL 的查询参数及锚点。"""
    if not isinstance(value, str) or not value.strip():
        return "应填写非空链接"
    if image and IMAGE.match(value):
        return
    if value != value.strip() or re.search(r"[\x00-\x1f\x7f\\]", value):
        return "请移除两端空白、反斜线或控制字符"
    try:
        url = urlsplit(value)
        if url.scheme:
            if url.scheme not in ("http", "https") or not url.hostname or re.search(r"\s", url.netloc):
                return "外链仅支持有效的 http 或 https 网址"
            _ = url.port  # 触发非法端口检查
            return
        if not url.path:
            if entry and url.fragment and not url.netloc:
                return
            return "缺少本地文件路径"
        name = unquote(url.path, errors="strict")
        if (value.startswith("/") or name.startswith("/") or ".." in name.split("/")
                or re.search(r"[\x00-\x1f\x7f\\:]", name)):
            return "请使用站内相对路径，避免根路径、盘符或上级目录"
        target = (ROOT / name).resolve()
        if target.is_dir() and entry:
            target = (target / "index.html").resolve()
        if ROOT not in target.parents:
            return "目标超出站点目录"
        if not target.is_file():
            return "文件不存在，请检查路径和大小写：" + name[:100]
    except (OSError, ValueError, RuntimeError):
        return "网址或本地路径无效"


def check_rows(rows, errors):
    ids, slots, refs = {}, {}, []
    for n, row in enumerate(rows, 1):
        at = f"content.js 第 {n} 条"
        if not isinstance(row, dict):
            errors.append(at + " 应为对象")
            continue
        key = row.get("id")
        if not isinstance(key, str) or not re.fullmatch(r"[a-zA-Z0-9][a-zA-Z0-9_-]*", key):
            errors.append(at + " id 须以字母或数字开头，仅可用英数字、下划线和短横线")
        elif key.lower() in RESERVED:
            errors.append(at + " id 与站点保留栏目重名")
        elif key in ids:
            errors.append(at + f" id 与第 {ids[key]} 条重复")
        else:
            ids[key] = n
            at += f" ({key})"

        def text(field):
            v = row.get(field, "")
            return v.strip() if isinstance(v, str) else ""

        if not text("title"):
            errors.append(at + " 缺少标题 title")
        for field, choices in (("group", GROUPS), ("type", TYPES)):
            if row.get(field) not in choices:
                errors.append(at + f" {field} 应为 " + " / ".join(choices))
        if row.get("section") not in (None, "", "games", "fun", "tools", "scenes"):
            errors.append(at + " section 须为 games、fun、tools、scenes 或留空")
        if "featured" in row and not isinstance(row["featured"], bool):
            errors.append(at + " featured 应为布尔值 true 或 false")
        for field in ("summary", "detail", "body", "label", "action", "keywords", "duration", "sceneTitle", "sceneNote"):
            if field in row and not isinstance(row[field], str):
                errors.append(at + f" {field} 应为文本")

        def link(field, v, image=False, entry=False):
            reason = check_link(v, image, entry)
            if reason:
                errors.append(f"{at} {field}：{reason}")

        for field in ("url", "source", "video", "cover", "poster", "screenshot", "scene", "sceneCover"):
            v = row.get(field)
            if v not in (None, ""):
                link(field, v, field in ("cover", "poster", "screenshot", "sceneCover"), field in ("url", "source"))
        if text("scene") or row.get("section") == "scenes":
            if not re.fullmatch(r"\./(?:(?:[\w-]+/)*[\w.-]+(?:\.glb|\.html\?orbit=1)|site/scenes/model\.html\?orbit=1#(?:room|shanhai|farm|stringlight|fireworks))", text("scene"), re.ASCII):
                errors.append(at + " scene 须为站内 GLB 或带 ?orbit=1 的网页路径")
            if not (text("cover") or text("sceneCover")):
                errors.append(at + " 3D 场景缺少封面或场景预览图")
        if text("video") and not VIDEO.search(text("video")):
            errors.append(at + " video 请填写 MP4 或 WebM 直链")
        frames = row.get("frames", [])
        if not isinstance(frames, list):
            errors.append(at + " frames 应为数组")
            frames = []
        for i, frame in enumerate(frames, 1):
            link(f"frames 第 {i} 张 src", frame.get("src") if isinstance(frame, dict) else None, True)

        entrance = text("url") or text("source") or text("video")
        if not entrance and not text("body") and not text("scene"):
            errors.append(at + " 至少填写 url、source、video、scene 或 body 之一")
        if "ring" in row:
            slot = row["ring"]
            if type(slot) is not int or slot < 1:
                errors.append(at + " ring 须为正整数，不上展环请删除此字段")
            elif slot in slots:
                errors.append(at + f" ring 与第 {slots[slot]} 条重复")
            else:
                slots[slot] = n
            if not entrance:
                errors.append(at + " 展环作品需要 url、source 或 video 作为入口")
            if not (text("cover") or text("poster") or frames or text("video")
                    or (row.get("type") == "video" and VIDEO.search(text("url")))):
                errors.append(at + " 展环缺少 cover、poster、frames 或预览视频")
        if row.get("related") not in (None, ""):
            refs.append((at + " related", row["related"]))
        for field in ("url", "source"):
            if text(field).startswith("#"):
                dest = text(field)[1:]
                if dest not in RESERVED:
                    refs.append((at + " " + field, dest))
    for label, dest in refs:
        if not isinstance(dest, str) or dest not in ids:
            errors.append(label + " 引用了不存在的内容 ID")
    return len(slots)


class Assets(HTMLParser):
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in ("script", "img") and "src" in a:
            field = "src"
        elif tag == "link" and set((a.get("rel") or "").lower().split()) & {"stylesheet", "icon", "preload"}:
            field = "href"
        elif tag == "a" and "href" in a and not (a["href"] or "").startswith(("mailto:", "tel:", "#")):
            field = "href"
        else:
            return
        reason = check_link(a.get(field))
        if reason:
            self.errors.append(f"{self.name} 第 {self.getpos()[0]} 行 {tag}：{reason}")


def main():
    argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawTextHelpFormatter).parse_args()
    errors = []
    try:
        rows = read_entries()
        count = check_rows(rows, errors)
    except (OSError, UnicodeError):
        errors.append("无法读取 content.js，请确认文件存在且使用 UTF-8")
    except (ValueError, RecursionError) as exc:
        errors.append(f"content.js：{exc}")
    for name in ("index.html", "editor.html", "resume.html"):
        try:
            parser = Assets()
            parser.name, parser.errors = name, errors
            parser.feed((ROOT / name).read_text(encoding="utf-8-sig"))
            parser.close()
        except (OSError, UnicodeError):
            errors.append(f"无法读取 {name}，请确认文件存在且使用 UTF-8")
    if errors:
        for msg in errors:
            print("错误：" + msg, file=sys.stderr)
        return 1
    print(f"检查通过，共 {len(rows)} 条内容、{count} 个展环位置。首页、编辑器和简历页的静态引用正常。")
    return 0


if __name__ == "__main__":
    sys.exit(main())
