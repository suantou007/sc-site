# sc-site · 苏畅的个人站

[打开网站](https://suantou007.github.io/sc-site/) · [作品列表](https://suantou007.github.io/sc-site/#games) · [简历](https://suantou007.github.io/sc-site/resume.html) · [接手与协作](CONTRIBUTING.md) · [改动记录与原因](docs/decisions.md)

这是一个部署在 GitHub Pages 上的静态个人站。首页用可旋转的展环展示全部项目，往下是个人档案、随笔、3D 建模与游戏、工具和趣味实验。所有作品都可以从页面直接进入。站点本身没有后端，普通内容更新无需安装前端依赖。

## 第一次运行

准备 Git 和 Python 3。在终端执行以下命令。如果打算通过自己的 Fork 提交，第一行换成自己的仓库地址。

```sh
git clone https://github.com/suantou007/sc-site.git
cd sc-site
python3 scripts/check_site.py
python3 -m http.server 8000 --bind 127.0.0.1
```

Windows 可将 `python3` 换成 `py -3`。打开[本地首页](http://127.0.0.1:8000/)或[本地编辑室](http://127.0.0.1:8000/editor.html)。退出预览按 Ctrl+C。用本地 HTTP 服务可以完整加载 3D 预览和子站。

**第一次改内容**，在编辑室选一件作品，改「卡片补充说明」，保存到当前仓库根目录，刷新[本地作品列表](http://127.0.0.1:8000/#games)。另开终端，在同一仓库运行 `git diff -- content.js` 确认改动。编辑室只在本地启用。

## 去哪里改

| 目标 | 编辑位置 | 说明 |
| --- | --- | --- |
| 新增或下架作品、文章、预览视频、调整展环顺序 | [content.js](content.js) 或本地 [editor.html](editor.html) | [字段说明和可复制的示例](docs/content.md) |
| 修改联系方式、介绍和工作经历 | [profile.js](profile.js) | 简历 PDF 单独维护 |
| 更换简历原件 | [scripts/resume/](scripts/resume/) | [生成两页预览和下载文件](scripts/resume/README.md) |
| 改分类规则 | [site/catalog.js](site/catalog.js) | 首页与编辑室共用。单个作品优先改 `section` |
| 改作品卡片、搜索、弹窗、视频播放 | [site/home/](site/home/) | 从 [home.js](site/home/home.js) 和 [home.css](site/home/home.css) 开始 |
| 改展环旋转、手势、3D 预览 | [site/ring/](site/ring/) | [ring.js](site/ring/ring.js) 负责交互，[live-previews.js](site/ring/live-previews.js) 管理实时场景 |
| 改编辑室、导出或本地保存 | [site/editor/](site/editor/) | [editor.js](site/editor/editor.js) 负责编辑和校验 |
| 改某个游戏或互动作品 | [子站与资源地图](docs/architecture.md) | 先核对是手写页面、构建产物还是外部链接 |

## 交给下一个人

- [协作与发布](CONTRIBUTING.md) 说明另一个账号如何开分支、提交 PR、检查上线和回退。
- [目录、命名和清理](docs/architecture.md) 说明哪些是原作、哪些是首页预览、哪些旧地址仍有人使用。
- [设计与工程决策](docs/decisions.md) 记录每次取舍、对应提交和需要保留的行为。
- [AGENTS.md](AGENTS.md) 给在全新会话中工作的代码助手提供相同的项目约定。

**公开范围**　`main` 分支根目录由 GitHub Pages 直接发布。提交前核对附件、原始链接、个人资料和文件元数据。仓库保留 [Lucide](assets/LUCIDE-LICENSE.txt)、[Three.js](museum/THREE-LICENSE.txt) 及各作品随附的许可文件。
