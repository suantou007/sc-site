# 更新两页简历

只有更换公开简历时才需要本工具。站点直接使用已提交的 PDF、预览图和 HTML。生成器会原样复制源 PDF，请先核对个人联系方式、链接、批注和文档属性。

## 准备环境

在仓库根目录打开终端。使用 Python 3.11 或更新版本，并安装带有 `pdftoppm` 的 Poppler。macOS 可用 `brew install poppler`，Ubuntu 可用 `sudo apt install poppler-utils`。Windows 将 Poppler 的可执行文件目录加入 PATH。

```sh
pdftoppm -v
python3 -m venv ../sc-resume-env
source ../sc-resume-env/bin/activate
python -m pip install -r scripts/resume/requirements.txt
```

Windows 可用 `py -3` 创建虚拟环境，在 PowerShell 执行 `../sc-resume-env/Scripts/Activate.ps1` 激活。

## 先在临时目录复现

```sh
python scripts/resume/render.py assets/su-chang.pdf --download-name "苏畅-简历-V26.pdf" --output ../resume-check
```

临时目录仅写出下表四个文件。如需独立预览，再把站点根目录的 `resume.css` 和 `logo.svg` 复制到该目录。不同 Poppler 版本和字体环境可能影响渲染。

## 发布新版本

省略 `--output` 时写入本仓库。把示例路径改成已确认可公开的文件。默认下载名为 `苏畅-简历.pdf`，也可通过 `--download-name` 指定文件名。

```sh
python scripts/resume/render.py "../新简历.pdf"
git status --short
```

| 生成文件 | 用途 |
| --- | --- |
| `assets/su-chang.pdf` | 原始 PDF 和固定下载地址 |
| `assets/cv-page-1.webp`、`assets/cv-page-2.webp` | 216 DPI 无损页面预览 |
| `resume.html` | 由 `resume.tmpl` 生成，包含可选文字、链接与缩放控件 |

模板适配两页 PDF。页数、链接格式或图像校验失败会中止生成，全部渲染通过后再替换文件。网页只启用 HTTPS、电话和邮件链接。使用带文字层的 PDF，才能在预览上选择文字。

按[站点说明](../../README.md)启动本地预览，打开 `/resume.html`。检查两页排版、缩放、文字选择、链接和原件下载。四个输出应随同一变更提交。首页的联系方式另在 `profile.js` 中维护。
