# 目录、命名与清理

这个仓库同时是源代码目录和发布目录。GitHub Pages 使用 `main` 根目录和 `.nojekyll`。主页可以直接修改，部分子站只包含编译后的网页。所有站内资源都使用相对路径，以适配正式站的 `/sc-site/` 前缀和本地的 `/`。

## 目录地图

```text
index.html              首页，负责声明页面骨架和脚本加载顺序
content.js              作品、文档和展环位置，编辑室读写的唯一内容清单
profile.js              联系方式、履历、个人简介
editor.html             本地编辑室入口
resume.html, resume.css 生成的简历页与手写样式
assets/                 站点共用媒体、简历、图标许可
site/
  catalog.js            首页与编辑室共用的分类规则
  home/                 卡片、搜索、详情、导航和装饰动画
  ring/                 展环、实时预览切换和展厅背景
  scenes/               首页 3D 场景、缩略图切换和模型查看器
  editor/               本地表单、校验、文件保存和导出
scripts/
  check_site.py         离线校验，不依赖第三方包
  scenes/               模型查看器源码和打包脚本
  resume/               更新简历的源模板、脚本和依赖
docs/                   内容指南、设计决策和本说明
.github/                PR 模板、自动校验工作流
```

## 一个条目怎样出现在页面上

1. [index.html](../index.html) 按顺序加载 `profile.js`、`content.js`、`site/catalog.js`、图标和首页代码。脚本使用 `defer` 保证依赖顺序。编辑室使用同一个内容文件和同一套栏目规则。
2. [home.js](../site/home/home.js) 中的 `hero()` 取有 `ring` 的作品并按数字排序。`home()` 通过 `sectionFor()` 分栏，同栏内精选靠前，其他条目按清单顺序排列。图左文右的项目卡片由 `card()` 生成。
3. [ring.js](../site/ring/ring.js) 处理旋转、拖动、方向键和惯性。[live-previews.js](../site/ring/live-previews.js) 按 ID 加载三种实时场景，失败时保留封面或录屏。点击正面屏幕进入原作品。新建普通项目只需更新内容清单。
4. 卡片视频由 `watchClip()` 观察可见比例，展环使用独立播放逻辑。改视频时分别检查两处。项目经历区点击后直接打开链接，其他卡片的站内跳转效果由 [link-transition.js](../site/home/link-transition.js) 处理。栏目小动画和年度信插画分别在 `section-accents.*`、`personal-cards.*`。
5. `route()` 处理分享地址。`?work=room` 把房间转到首屏正面，`#games` 定位栏目，`#room` 打开站内详情，`my-favorite-room/index.html` 才是房间原作。`#resume` 跳到 `resume.html`。

## 场景预览

[gallery.js](../site/scenes/gallery.js) 在栏目进入视口时加载 [旋转展台](../scripts/scenes/carousel.mjs)。展品共用一个 Three.js 场景。展厅、地板和照明沿用 `museum/hall.js` 和 `museum/objects.js`。点正中作品暂停展台，打开单件近看预览。返回时卸载预览，保留原位。离开视口后暂停渲染。若 WebGL 不可用，保留对应实拍图和重试按钮。

[exhibits.mjs](../scripts/scenes/exhibits.mjs) 统一创建我的小屋、钟山烛龙、烟花地图和弦光工作室。弦光用 [avenue.mjs](../scripts/scenes/avenue.mjs) 将《飞越长卷 3D》里的伞街、海湾和摩天轮合成微缩景观。首屏的烛龙实时预览仍使用 `museum/zhulong/`。

展台停稳后按需重绘，拖动时降低阴影和反射的更新频率，松手停稳时完整绘制。近看页在 `orbit:ready` 后通过 `orbit:bearing:<度数>` 双向同步相对初始朝向的角度，范围为 −180° 到 180°。收到角度反馈后才显示滑杆，独立场景可继续使用方向按钮。

人生博物馆用 [earth-hall.mjs](../scripts/scenes/earth-hall.mjs) 制作微缩展品，三面展墙呈现相机、花和站台。穹顶是展台专用造型。近看和首屏从 [Earth Online](../earth/index.html) 载入真实展厅。

林默故居从建模工程导出，近看保留 RoofFront 和 RoofBack 两组屋顶，缩略版合并为四个绘制批次。展台上的小岛模型从公开试玩场景提取，微缩模型见 `assets/scenes/mini/`。近看时妈祖小岛和 Earth Online 用各自网页的 `?orbit=1` 模式。GLB 原件由 [model.mjs](../scripts/scenes/model.mjs) 加载。使用已安装 Three.js 0.183.2 和 esbuild 的项目，执行 `node scripts/scenes/build.cjs <该项目目录>`，提交生成的 `site/scenes/carousel.js` 和 `site/scenes/model.js`。Three.js 许可见 [THREE-LICENSE.txt](../mazu/THREE-LICENSE.txt)。

[烟花地图](../scripts/scenes/plaza-mini.mjs) 沿用试玩里的广场坐标、舞台地面和[蓝鲸](../scripts/scenes/fireworks.mjs)，将湖面与远岸收进圆形展盘。近看可点亮夜空。试玩仍从独立子站加载完整地图。

### 已撤展的镰刀虫动作对照

原展台使用 `assets/scenes/mini/blender.glb` 的静态姿势。近看加载 `blender/insect.glb`，共用一个骨架，切换 `Native` 和 `Skills` 时保留播放时间。替换模型时同步核对片段名、运动范围、线框蒙皮和调研页的来源署名。

[调研页](../blender/index.html) 的全身与局部视频各自合成左右两组画面。两段均为每秒 60 帧，按帧号从 1 到 181 对齐。`motion.json` 记录两组动作的测量结果。`transfer.csv` 只比对 A 组在 Blender 与 Three.js 中的骨盆位置和蒙皮后高度。同机位滑块使用 A 组第 106 帧。导出复查来自另一轮警戒动作实验。

## 子站和公开链接

| 路径 | 身份与维护方式 |
| --- | --- |
| [blender/](../blender/) | Blender 技术调研。动作、渲染与导出分别验证。保留原模型作者、CC BY 4.0 链接及改动说明 |
| [烟花地图试玩](../fireworks/play/) · [实录](../fireworks/) | 按[主工程同步说明](../CONTRIBUTING.md#跨年烟花地图)更新。单人试玩依赖本地 Three.js 和 scripts/scenes 下的 fireworks.mjs、whale-data.mjs。分段实录展示原版多人地图。更新视频时同步调整章节起点与缩略图 |
| [my-favorite-room/](../my-favorite-room/) | 当前房间原作的静态构建。作品 ID 沿用 `room` |
| [earth/](../earth/) | Earth Online 3D 展厅《沿途的光》。展环通过 `?preview=1` 调用同一渲染器。旧馆藏页保留为 [collection.html](../earth/collection.html) |
| [mazu/](../mazu/) | 《妈祖寄福》Three.js 单文件体验与预览实录。发布版只保留渲染需要的模型数据，使用原工程重新构建时须移除编辑器脚本与元数据，保留目录内许可 |
| [yuexinmao/](../yuexinmao/) | 月薪猫 AI 口播实验。两个有声节选、字幕和各版本的试听时间点放在同一目录。首页预览同步展示两版波形、句尾停顿和原始人声片段 |
| [assets/chart/](../assets/chart/) | 本命星盘报告公开节选。页面只用节选文字、示意图与末页建议截图，原始报告与排盘信息保留在站外 |
| [stringlight/](../stringlight/) | [飞越长卷](../stringlight/index.html) 展示无声成片和卡点微调。[实时光效](../stringlight/live.html) 沿用四套着色器，兼容原来的 `?preview=1` 入口 |
| [wenxiang/](../wenxiang/) | 《问象室》原作。[site-entry.js](../wenxiang/site-entry.js) 用 `?scene=answer` 进入答案之书，`?scene=coins` 进入铜钱六爻。无参数打开案台。展环直接加载当前子站首页，离开即卸载。更新子站无须重录视频。省流量或加载失败时使用 [封面](../assets/wenxiang/cover.webp)，两种玩法的原始素材在 [answer-book](../assets/answer-book/) 与 [bagua](../assets/bagua/) |
| [letter/](../letter/) | 年度信原文页面和 `2026.pdf` |
| [museum/](../museum/) | 早期 3D 展厅，`earth-preview.html` 是旧版展台，`zhulong/index.html` 继续为首页提供实时预览 |
| [room/](../room/) | 旧版独立房间。日夜与灯光素材由代码动态拼接文件名 |
| [farm/](../farm/)、[cloudtest/](../cloudtest/)、[game-show/](../game-show/) | 保留曾公开的直达地址，首页已撤下。Cloud Test 和 Game Show 包含打包资源 |
| 山海图鉴、ENTP、B 站和飞书等站外页面 | 原作在其他地址，展示信息和原始链接由 `content.js` 管理 |

带哈希的 JS、CSS 和模型属于子站构建结果。大改先取得对应源工程及权限，在原工程编译，核对资源使用相对路径，再整体替换对应目录并保留许可证。当前仓库可以直接部署这些页面，完整子站开发环境需从各自源工程取得。

## 更新 Earth Online

从安装过依赖的 Earth Online 0.6.2 源码构建，运行 `node scripts/earth/build.cjs "<Earth Online 工程目录>"`。适配入口在 `scripts/earth/show.tsx`，产物为 `earth/hall.js` 和 `earth/hall.css`。构建仅引入展厅组件、内置模型、站台示例与材质。材质和窗景来源见原项目 `src/gallery/assets/*-source.md`，第三方许可见 `earth/NOTICE.txt` 和 `earth/fonts/`。

## 命名和清理约定

- 新条目使用稳定的英文短名，例如 `room-notes`。标题可以改，ID 和已公开 URL 保持稳定。现有的 `room` 等历史 ID 保留。普通文档、游戏和工具直接用编辑室新增。
- 新作品的共享素材放 `assets/<id>/cover.webp`、`assets/<id>/preview.mp4`。独立子站用 `<slug>/index.html`，专属资源跟着子站走。已有媒体直链沿用原位置。标识、文件名和引用的大小写保持一致。
- 删除展示时先从清单移除条目，再检查 `related`、内部链接、3D 预览映射、定制卡片和分享地址。只想退出首屏时去掉 `ring` 即可。清理资源前先查静态引用、动态路径和历史发布记录。
- 例如用 `git grep -n -F 'real-room.webp'` 查当前引用，用 `git log --all -- assets/real-room.webp` 查来源。无引用也可能有外部直链。把清理做成独立提交，让后续人员可以单独回退。
- 原稿、凭据、私密素材和本地测试产物放在仓库外。根目录由 Pages 发布，即使首页没有链接，文件也可能被直接访问。
