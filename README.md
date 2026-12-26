# 蒜头的小站

[访问小站](https://suantou007.github.io/sc-site/) · [互动房间](https://suantou007.github.io/sc-site/room/) · [三件藏品](https://suantou007.github.io/sc-site/museum/)

个人主页、作品和文档共用一份内容清单。无构建步骤，无访客追踪。静态文件下载到本地后直接打开 index.html 即可。外部项目链接沿用原页面的访问权限。

## 新增一篇文档或一个项目

1. 用桌面 Chrome 或 Edge 打开本地 editor.html，点「新增」。粘贴飞书、B 站或 GitHub 链接，或直接填写正文。正文用空行分段，行首两个井号加空格可写小标题。
2. 选「游戏探索」「趣味实验」或「自我探索」。文章会出现在文档站，其他类型会进入全部作品。勾选「首页精选」可以把任意一条放在首页。用上下移动按钮决定顺序。
3. 可从本地选择封面。编辑器会将图片压缩后合并到内容清单。未选择时，页面自动显示该内容类型的图标。推荐用 16∶9 横图。
4. 点「保存到站点」，选择当前项目根目录。也可以用「导出文件」替换同目录的 content.js。刷新本地 index.html 预览。
5. 本地保存只改变这台电脑上的文件。发布时将改动推送到 main，GitHub Pages 会自动更新。可直接在 GitHub 网页编辑 content.js，文件格式是 window.entries = 后跟一组合法 JSON，末尾加分号。

## 维护

- content.js 管理作品、文档、外链、正文和排序。id 保持不变，已分享的详情链接就能沿用。文档与作品可通过 related 字段互相推荐。
- 作品支持单独的预览短片与界面截图。在 assets 放入 MP4 和截图后，可在 content.js 中按弦光工作室的示例填写 video 和 screenshot。新增的媒体文件也要一起提交。
- 农场试玩使用本地天气和日记，刷新会回到第一天。弦光工作室的无声预览按模拟节拍渲染。PocketStore 卡片使用产品示意插画。
- profile.js 管理公开版简历信息。修改后可在 Chrome 打开 resume.html，打印一份 A4 PDF，关闭页眉页脚，再替换 assets/su-chang.pdf。
- 首页的海浪声在本机合成，按需开启。房间的便签与收藏进度仅存在访问者的当前浏览器。
- 站点文件公开可见，发布前请确认文字、链接及附件适合公开。
- 使用 Lucide 界面图标及 Three.js 展示模型，许可见 assets/LUCIDE-LICENSE.txt 和 museum/THREE-LICENSE.txt。
