# 蒜头的小站

[访问小站](https://suantou007.github.io/sc-site/) · [互动房间](https://suantou007.github.io/sc-site/room/) · [个人简历](https://suantou007.github.io/sc-site/resume.html) · [Earth Online 展厅](https://suantou007.github.io/sc-site/museum/) · [年度信](https://suantou007.github.io/sc-site/letter/) · [ENTP](https://suantou007.github.io/entp/)

个人主页、作品和文档共用一份内容清单。无构建步骤，无访客追踪。静态文件下载到本地后直接打开 index.html 即可。外部项目链接沿用原页面的访问权限。

## 新增一篇文档或一个项目

1. 用桌面 Chrome 或 Edge 打开本地 editor.html，点「新增」。粘贴飞书、B 站或 GitHub 链接，或直接填写正文。正文用空行分段，行首两个井号加空格可写小标题。
2. 选择方向和类型。所有条目都在首页，文章进入「文档与随笔」，视频、音乐进入「视频与趣味实验」，游戏和开源工具进入对应的横滑列表。勾选「首页精选」在本栏优先显示，用上下移动按钮调整顺序。
3. 可从本地选择封面。编辑器会将图片压缩后合并到内容清单。未选择时，页面自动显示该内容类型的图标。推荐用 16∶9 横图。
4. 点「保存到站点」，选择当前项目根目录。也可以用「导出文件」替换同目录的 content.js。刷新本地 index.html 预览。
5. 本地保存只改变这台电脑上的文件。发布时将改动推送到 main，GitHub Pages 会自动更新。可直接在 GitHub 网页编辑 content.js，文件格式是 window.entries = 后跟一组合法 JSON，末尾加分号。

## 首页作品转台

拖拽转台、横滑、点后排作品或按左右键，把作品转到正面。点正面的模型或按回车近看，左右拖动可转动单件模型。点击模型上的标记可切换灯光、吹动风车或打开收藏展品。按 Esc 返回。点转台上的标题可直接打开作品。手动切换后轮播暂停，可点播放键继续。系统开启「减少动态效果」时，作品直接切换。缺少 WebGL 2 时，转台使用实景快照，点击正面作品即可进入。

分享时使用 [房间近景](https://suantou007.github.io/sc-site/?work=room&view=close) 这样的链接。work 可填写 room、shanhai、farm、stringlight、earth。去掉 view 参数即可让对应作品停在转台正面。

转台展出 My Favorite Room、山海图鉴、Pastoral Dreams、弦光工作室和 Earth Online。标题与目的链接来自 content.js。修改这些作品的文案和链接后，保留原 id 即可同步。添加常规作品或文档只需使用编辑室。

为新作品定制微缩模型时，在 museum/exhibits.js 登记模型函数，在 museum/inspection.js 的 brief 中设置近景说明和标记，并在 museum/foyer.js 的 projects 清单加入 id。模型以 y=0 为底面、+Z 朝向观众，水平半径约 1.85，高约 2.5。更换转台阵容后同步更新 museum/foyer*.webp 的桌面和手机快照。

## 维护

- 首页预览进入画面一半时自动静音循环，横滑、向下滚动或切换标签页离开后暂停。点击画面可以暂停或继续，右下角可放大。系统开启「减少动态效果」时点按播放。B 站等平台链接沿用原站播放器。

- content.js 管理作品、文档、外链、正文和排序。id 保持不变，已分享的详情链接就能沿用。文档与作品可通过 related 字段互相推荐。
- 编辑室的「预览视频」可以粘贴 MP4 或 WebM 直链，作品链接单独填写。B 站等平台的播放页地址请填在「作品或文档链接」。本地视频可放在 assets 文件夹里，填入 ./assets/文件名.mp4 并一起提交视频文件。
- GitHub Pages 兼容 #games、#fun、#self、#docs 和 #all 链接，直接跳到首页对应部分。letter/ 下为年度信原文网页和四页 PDF。
- 农场试玩使用本地天气和日记，刷新会回到第一天。弦光工作室的无声预览按模拟节拍渲染。PocketStore 卡片使用产品示意插画。
- profile.js 管理「关于我」的介绍和 GitHub 地址。resume.html 按原简历两页展示。更新时同时替换 assets/su-chang.pdf、assets/cv-page-1.webp 和 assets/cv-page-2.webp，并重新生成 resume.html 的文本与链接。
- 首页的海浪声在本机合成，按需开启。房间的便签与收藏进度仅存在访问者的当前浏览器。
- 站点文件公开可见，发布前请确认文字、链接及附件适合公开。
- 使用 Lucide 界面图标及 Three.js 展示模型，许可见 assets/LUCIDE-LICENSE.txt 和 museum/THREE-LICENSE.txt。
