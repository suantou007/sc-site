# 蒜头的小站

[访问小站](https://suantou007.github.io/sc-site/) · [互动房间](https://suantou007.github.io/sc-site/my-favorite-room/) · [个人简历](https://suantou007.github.io/sc-site/resume.html) · [Earth Online 展厅](https://suantou007.github.io/sc-site/earth/) · [年度信](https://suantou007.github.io/sc-site/letter/) · [ENTP](https://suantou007.github.io/entp/)

个人主页、作品和文档共用一份内容清单。无构建步骤，无访客追踪。本机可直接打开 index.html 预览首页。要试玩使用模块加载的作品，请在站点目录执行 `python3 -m http.server 8000 --bind 127.0.0.1`，然后访问 [本地站点](http://127.0.0.1:8000/)。外部项目链接沿用原页面的访问权限。

## 新增一篇文档或一个项目

1. 用桌面 Chrome 或 Edge 打开本地 editor.html，点「新增」。粘贴飞书、B 站或 GitHub 链接，或直接填写正文。正文用空行分段，行首两个井号加空格可写小标题。
2. 选择方向和类型。所有条目都在首页，文章进入「文档与随笔」，视频、音乐进入「视频与趣味实验」，游戏和开源工具进入对应的横滑列表。勾选「首页精选」在本栏优先显示，用上下移动按钮调整顺序。
3. 可从本地选择封面。编辑器会将图片压缩后合并到内容清单。未选择时，页面自动显示该内容类型的图标。推荐用 16∶9 横图。
4. 点「保存到站点」，选择当前项目根目录。也可以用「导出文件」替换同目录的 content.js。刷新本地 index.html 预览。
5. 本地保存只改变这台电脑上的文件。发布时将改动推送到 main，GitHub Pages 会自动更新。可直接在 GitHub 网页编辑 content.js，文件格式是 window.entries = 后跟一组合法 JSON，末尾加分号。

## 首页十二件作品

首页用 12 块屏幕围成整圈，约 11 秒转过一件作品。鼠标移到作品上，圆环停下，屏幕内的预览继续播放。移开后自动续转。触屏和触控板每次横滑都只切换一件。点击侧面作品把它转到正面，点击正面屏幕或标题进入原作。也可以用方向键切换，回车打开。

《山海图鉴》的钟山烛龙、Earth Online 的三件藏品和弦光工作室的镜像花阵实时渲染。加载期间先播静音实录，不支持 WebGL 的设备沿用实录。其余作品使用录屏、截图或封面。离开首屏、切换标签页或打开搜索时暂停。右下角可手动暂停。启用系统的「减少动态效果」后，默认静止，直接打开链接。

点击站内作品，粒子会从点击处向外散开，再进入作品。按 Esc 可在跳转前取消。简历、电话、邮箱和站外原文直接打开。顶部的邮箱和电话可点击或复制，联系方式在 profile.js 更新。简历原件和联系方式分别维护。

| 顺序 | 直接打开作品 | 分享转台位置 |
|---|---|---|
| 01 | [My Favorite Room](https://suantou007.github.io/sc-site/my-favorite-room/index.html) | [转到正面](https://suantou007.github.io/sc-site/?work=room) |
| 02 | [山海图鉴](https://suantou007.github.io/shanhai-tujian/) | [转到正面](https://suantou007.github.io/sc-site/?work=shanhai) |
| 03 | [Earth Online](https://suantou007.github.io/sc-site/earth/index.html) | [转到正面](https://suantou007.github.io/sc-site/?work=earth) |
| 04 | [蒜头的自我研究档案](https://suantou007.github.io/entp/) | [转到正面](https://suantou007.github.io/sc-site/?work=manual) |
| 05 | [胖人许愿指北](https://www.bilibili.com/video/BV12tf2BdEne/) | [转到正面](https://suantou007.github.io/sc-site/?work=wish) |
| 06 | [云测试 · Cloud Test](https://suantou007.github.io/sc-site/cloudtest/index.html) | [转到正面](https://suantou007.github.io/sc-site/?work=cloudtest) |
| 07 | [弦光工作室](https://suantou007.github.io/sc-site/stringlight/index.html) | [转到正面](https://suantou007.github.io/sc-site/?work=stringlight) |
| 08 | [给蒜头的信](https://suantou007.github.io/sc-site/letter/index.html) | [转到正面](https://suantou007.github.io/sc-site/?work=letter) |
| 09 | [视频转调研文档 Skill](https://github.com/suantou007/diaoyan-skill) | [转到正面](https://suantou007.github.io/sc-site/?work=tool) |
| 10 | [Wayline](https://github.com/suantou007/Wayline) | [转到正面](https://suantou007.github.io/sc-site/?work=wayline) |
| 11 | [Pastoral Dreams](https://suantou007.github.io/sc-site/farm/index.html) | [转到正面](https://suantou007.github.io/sc-site/?work=farm) |
| 12 | [发版室 · Game Show](https://suantou007.github.io/sc-site/game-show/index.html) | [转到正面](https://suantou007.github.io/sc-site/?work=release) |

## 这页故事

从[外婆的阳台](https://suantou007.github.io/sc-site/#story)读起，经过游戏、音乐、工具、手记和年度信，最后回到[窗台](https://suantou007.github.io/sc-site/#window)。访客可以写下一个念头，让花开出来。内容只保存在当前浏览器的本地存储中，可随时改写或清除。

章节按栏目排列。增删作品或文档时照常更新 content.js，空栏目连同对应的过渡文字一起隐藏。要改故事，编辑 museum/story.js 里的 chapters、opening 和 ending。首尾插画共用 museum/windowsill.svg，黎明版本使用 #morning。

## 换一件作品

在本地编辑室选中一条内容，填写作品原始链接，选择横向封面或添加 MP4 预览，然后设置「首页展环位置」。从环外换入新作品时，原作品仍在下方栏目。环上的两件作品会互换位置。只想更新文档时，选「仅在下方栏目展示」即可。

位置由 content.js 每条内容的 ring 数字控制。分享链接使用 id，移动作品后原链接依然有效。未提供专门的作品网址时，屏幕会打开公开代码仓库或视频原片。

## 维护

- 下方横滑栏里的视频进入画面一半时自动静音循环，横滑、向下滚动或切换标签页离开后暂停。点击画面可以暂停或继续，右下角可放大。系统开启「减少动态效果」时点按播放。B 站等平台链接沿用原站播放器。

- content.js 管理作品、文档、外链、正文和排序。id 保持不变，已分享的详情链接就能沿用。文档与作品可通过 related 字段互相推荐。
- 编辑室的「预览视频」可以粘贴 MP4 或 WebM 直链，作品链接单独填写。B 站等平台的播放页地址请填在「作品或文档链接」。本地视频可放在 assets 文件夹里，填入 ./assets/文件名.mp4 并一起提交视频文件。
- GitHub Pages 兼容 #games、#fun、#self、#docs 和 #all 链接，直接跳到首页对应部分。letter/ 下为年度信原文网页和四页 PDF。
- 农场使用本地天气和日记，刷新回到第一天。房间便签留在访问者的浏览器里。Earth Online 使用三件样品，支持本地策展，未连接私人 AI 服务。弦光网页版使用桌面版四套着色器，支持导入本地音频，MP4 导出保留在桌面版。云测试为交互原型，使用示例数据。PocketStore 卡片使用产品示意插画。
- profile.js 管理「关于我」的介绍和 GitHub 地址。resume.html 按原简历两页展示。更新时同时替换 assets/su-chang.pdf、assets/cv-page-1.webp 和 assets/cv-page-2.webp，并重新生成 resume.html 的文本与链接。
- 首页的海浪声在本机合成，按需开启。
- 站点文件公开可见，发布前请确认文字、链接及附件适合公开。
- 使用 Lucide 界面图标及 Three.js 展示模型，许可见 assets/LUCIDE-LICENSE.txt 和 museum/THREE-LICENSE.txt。
