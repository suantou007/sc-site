"""Build the two-page résumé viewer from the public copy of the PDF."""

import argparse
import re
import shutil
import subprocess
import tempfile
from html import escape
from pathlib import Path
from urllib.parse import urlsplit

HERE = Path(__file__).resolve().parent
SITE = HERE.parents[1]


def link_label(uri):
    """Only activate absolute HTTPS, phone and email links from the PDF."""
    if not uri or re.search(r"[\s\x00-\x1f\x7f\\]", uri):
        raise ValueError("PDF 包含空链接、空白字符或反斜线")
    url = urlsplit(uri)
    if url.scheme == "https" and url.hostname and url.username is None:
        # Reading .port also rejects malformed and out-of-range ports.
        if url.port == 0 or url.netloc.endswith(":"):
            raise ValueError("PDF 中的 HTTPS 端口无效")
        if url.hostname == "my.feishu.cn":
            return "About me · 飞书原文"
        return "访问 " + url.hostname
    if not url.netloc and not url.fragment:
        if url.scheme == "tel" and not url.query and re.fullmatch(r"\+?[0-9().-]*\d", url.path):
            return "拨打简历中的电话"
        if url.scheme == "mailto" and re.fullmatch(r"[^@/]+@[^@/]+", url.path):
            return "发送电子邮件"
    raise ValueError("PDF 链接无效。请检查 HTTPS、mailto 或 tel 地址")


def text_runs(page):
    """Split columns at 8 pt gaps, then restore smaller spaces within each run."""
    for line in page.extract_text_lines():
        group = []
        for char in line["chars"]:
            if group and char["x0"] - group[-1]["x1"] > 8:
                yield group
                group = []
            group.append(char)
        if group:
            yield group


def page_html(page, index, image_size):
    def position(x, y, width, height):
        return (f"left:{x / page.width * 100:.3f}%;top:{y / page.height * 100:.3f}%;"
                f"width:{width / page.width * 100:.3f}%;height:{height / page.height * 100:.3f}%")

    priority = "high" if index == 1 else "auto"
    width, height = image_size
    section = [
        f'    <section class="paper" aria-label="第 {index} 页">',
        f'      <img width="{width}" height="{height}" alt="" fetchpriority="{priority}" src="./assets/cv-page-{index}.webp">',
        '      <div class="text">',
    ]
    for run in text_runs(page):
        text = "".join(
            (" " if i and char["x0"] - run[i-1]["x1"] > 1.7 else "") + char["text"]
            for i, char in enumerate(run)
        )
        if not text.strip():
            continue
        left = min(c["x0"] for c in run)
        top = min(c["top"] for c in run)
        w = max(c["x1"] for c in run) - left
        h = max(c["bottom"] for c in run) - top
        section.append(f'        <p style="{position(left, top, w, h)}"><span>{escape(text)}</span></p>')
    section.append("      </div>")
    for link in page.hyperlinks:
        uri = link["uri"]
        label = escape(link_label(uri))
        attrs = ' target="_blank" rel="noopener noreferrer"' if urlsplit(uri).scheme == "https" else ""
        coords = position(link["x0"], link["top"], link["width"], link["height"])
        section.append(
            f'      <a href="{escape(uri)}"{attrs} aria-label="{label}" title="{label}" style="{coords}"></a>'
        )
    section.append("    </section>")
    return "\n".join(section)


def render(source, output, download_name):
    import pdfplumber
    from PIL import Image, ImageChops

    converter = shutil.which("pdftoppm")
    if not converter:
        raise ValueError("请安装 Poppler 并将 pdftoppm 加入 PATH")
    if not download_name.lower().endswith(".pdf") or re.search(r"[/\\\x00-\x1f]", download_name):
        raise ValueError("--download-name 请填写以 .pdf 结尾的文件名，不含路径")
    template = (HERE / "resume.tmpl").read_text(encoding="utf-8")
    output.mkdir(parents=True, exist_ok=True)
    # Build a complete snapshot on the target filesystem before replacing any live asset.
    with tempfile.TemporaryDirectory(dir=output) as temp:
        stage = Path(temp)
        pdf = stage / "su-chang.pdf"
        shutil.copyfile(source, pdf)
        sections, images = [], []
        with pdfplumber.open(pdf) as doc:
            if len(doc.pages) != 2:
                raise ValueError(f"简历模板需要 2 页，当前 PDF 为 {len(doc.pages)} 页")
            subprocess.run([converter, "-r", "216", "-png", pdf, stage / "pg"], check=True)
            for index, page in enumerate(doc.pages, 1):
                preview = stage / f"cv-page-{index}.webp"
                with Image.open(stage / f"pg-{index}.png") as original:
                    sections.append(page_html(page, index, original.size))
                    original.save(preview, lossless=True, method=5, quality=86)
                    with Image.open(preview) as decoded:
                        diff = ImageChops.difference(original.convert("RGB"), decoded.convert("RGB"))
                        if diff.getbbox():
                            raise ValueError(f"第 {index} 页预览图像素校验失败")
                images.append(preview)

        html = template.replace("<!--PAGES-->", "\n".join(sections))
        html = html.replace("{{DOWNLOAD_NAME}}", escape(download_name))
        page_file = stage / "resume.html"
        page_file.write_bytes(html.encode("utf-8"))
        assets = output / "assets"
        assets.mkdir(exist_ok=True)
        for file in [pdf, *images]:
            file.replace(assets / file.name)
        page_file.replace(output / page_file.name)


def main():
    parser = argparse.ArgumentParser(description="生成两页简历预览、原始 PDF 副本与 HTML 文字和链接层。")
    parser.add_argument("pdf", type=Path, help="已确认可公开的两页 PDF")
    parser.add_argument("--output", type=Path, default=SITE, help="目标站点目录，默认是当前仓库根目录")
    parser.add_argument("--download-name", default="苏畅-简历.pdf", help="访客下载时的文件名")
    args = parser.parse_args()
    try:
        render(args.pdf.resolve(), args.output.resolve(), args.download_name)
    except ImportError:
        parser.error("请先安装 scripts/resume/requirements.txt 中的依赖")
    except (ValueError, OSError, subprocess.CalledProcessError) as exc:
        parser.error(str(exc))
    print(f"已生成 {args.output / 'resume.html'}、PDF 副本和两张经像素校验的 WebP 预览。")


if __name__ == "__main__":
    main()
