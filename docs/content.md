# 编辑作品与文档

1. 用桌面 Chrome 或 Edge 打开本地 editor.html，点「新增」。粘贴飞书、B 站或 GitHub 链接，或直接填写正文。正文用空行分段，行首两个井号加空格可写小标题。
2. 选择方向和类型。所有条目都在首页，文章进入「文档与随笔」，视频、音乐进入「视频与趣味实验」，游戏和开源工具进入对应的作品列表。勾选「首页精选」在本栏优先显示，用上下移动按钮调整顺序。
3. 可从本地选择封面。编辑器会将图片压缩后合并到内容清单。未选择时，页面自动显示该内容类型的图标。推荐用 16∶9 横图。
4. 点「保存到站点」，选择当前项目根目录。也可以用「导出文件」替换同目录的 content.js。刷新本地 index.html 预览。
5. 保存只改变本机文件。按[协作流程](../CONTRIBUTING.md)提交变更，合并到 main 后由 GitHub Pages 更新站点。

## 栏目与字段

[`#self`](https://suantou007.github.io/sc-site/#self) 定位到三张个人卡片。About Me 直接打开飞书随笔，首屏的「关于我」按钮（`#about`）打开站内简介。

「文档与随笔」紧跟三张卡片。默认展示前三篇，其他文章收在「更多文章」。目前前三篇来自 About Me 的「阅记与 AI 体验」。飞书更新后，按原文顺序手动维护文章标题、摘要及带段落锚点的链接，日期写在 `label`。

首页和本地编辑室共用 [site/catalog.js](../site/catalog.js)。普通作品可以在「作品栏目」选择展示位置，留空时由以下规则自动决定。

| 先后顺序 | 内容 | 显示位置 |
| --- | --- | --- |
| 1 | 保留 ID `aboutme`、`manual`、`letter` | 关于我，按此顺序展示在游戏与互动上方 |
| 2 | 类型 `doc` | 文档与随笔 |
| 3 | 可选字段 `section` | `games` 游戏与互动、`scenes` 3D 场景、`fun` 视频与趣味实验、`tools` 工具与开源项目 |
| 4 | 类型 `video`、`music` 或 `repo` | 视频和音乐进入趣味实验，代码仓库进入工具 |
| 5 | 类型 `game` 或探索方向 `games` | 游戏与互动 |
| 6 | 其余 | 视频与趣味实验 |

`group` 记录探索方向，影响搜索和标签。比如 Earth Online 属于自我探索，`group` 填 `self`，同时是一件互动作品，`section` 选 `games`。年度信、个人档案和文章各有独立版式。

| 字段 | 用法 |
| --- | --- |
| `id` | 唯一且长期稳定。新条目推荐小写英文和短横线，已发布的 ID 保留原样。首页的「关于我」还用到 `aboutme` |
| `title`、`summary`、`detail` | 标题、一句话介绍和可选的作品补充说明 |
| `group`、`type` | 方向可选 games、fun、self。类型可选 game、project、video、music、doc、repo |
| `url`、`source`、`video`、`body`、`scene` | 原作网址、源码地址、预览视频、详情正文或 3D 场景。至少填一项，展环还需要可打开的入口 |
| `sceneTitle`、`sceneCover`、`sceneNote` | 展品名、预览图和近看时的操作提示。留空分别沿用 `title`、`cover` 和 `summary`。场景必须有预览图或封面 |
| `cover`、`poster` | 列表封面和可选的展环专用封面。站内路径以仓库根目录为基准 |
| `featured`、`ring` | 前者为布尔值，只影响栏目排序。后者是唯一正整数，控制展环顺序，编辑室会在已有位置之外提供空位 |
| `related`、`keywords` | 关联另一项的 ID、额外检索词。删除作品时检查指向它的关联和手写链接 |
| `frames` | 图文样例数组，每项填写 `src`、`title`、`caption`。在清单中维护，编辑室导出时保留。图题和图注参与搜索 |

下面是一条可以放进数组的示例文章。改成自己的内容再提交。在已有条目之间插入时注意逗号。

```json
{
  "id": "editor-notes",
  "title": "编辑器试玩笔记",
  "group": "games",
  "type": "doc",
  "summary": "记录第一次搭建关卡时遇到的问题。",
  "body": "第一段放观察。\n\n第二段放下一次要验证的想法。"
}
```

外层保留 `window.entries = [ ... ];`。数组按 JSON 写，字符串用双引号，末项后省去逗号。手改后运行 `python3 scripts/check_site.py`。

## 3D 场景

「3D 建模与游戏」在展台下方只显示当前作品的卡片。带场景的游戏直接在这里展示。其他游戏仍使用游戏列表。趣味实验等其他类别可以同时拥有展品和原栏目入口。

用 `?view=model#scenes/linmo` 直接近看林默故居。模型细节视图里的成品、白模和线框使用同一份网格。面数从静态网格中读取，灯光粒子、独立游戏和网页不显示这组控件。双击模型表面可放大局部，复位按钮回到全景。

展品和成品可以有不同的名字。例如「钟山烛龙」是 `sceneTitle`，对应的「山海图鉴」是 `title`。调研条目可以用 `body` 写笔记、`frames` 放对照图、`source` 链接源码。没有原作地址时，点击主按钮直接打开笔记。

首页的 3D 展台默认停住。横拖、点两侧作品或选名字可以切换，宽屏还可直接点按或拖动刻度线。点正中作品近看。点「轮播」后约 11 秒换一件，手动选择后停在原位。支持角度反馈的模型可以在近看时拖动刻度线转向，复位回到原始视角。

新加入的 GLB 默认使用原件上展台，大模型建议另存一份轻量副本，按 [展台代码](../scripts/scenes/carousel.mjs) 中的 `miniature` 设置朝向和比例。新网页场景可单独提供立体模型，否则展台显示预览图。

带有 `scene` 的作品按清单顺序进入 `#scenes`。只展示模型时，选「3D 场景」栏目，填入站内路径，如 `./assets/scenes/linmo.glb`。已有游戏可以保留原栏目和 `url`，额外填写 `./mazu/index.html?orbit=1` 这样的场景入口。网页须实现旋转、缩放和复位等交互。直接分享某件作品用 `#scenes/linmo`，其中 `linmo` 是条目 ID。`scenes` 是栏目保留名。

程序建模作品使用 `./site/scenes/model.html?orbit=1#room` 这类路径。当前展品可选 `room`、`shanhai`、`stringlight`、`fireworks`。外部分享用首页地址加 `#scenes/room` 或 `#scenes/shanhai` 等作品锚点。

旧展品 `farm`、`well`、`tree`、`hawk`、`blender` 缺席时，原首页锚点转到人生博物馆。

预览时在项目根目录运行 `python -m http.server 8000 --bind 127.0.0.1`，访问 `http://127.0.0.1:8000/#scenes`。直接双击站点首页时，浏览器可能阻止 GLB 加载。发布后访客能够下载模型文件，提交前检查公开范围、贴图和附加数据。

## 首页作品展环

「项目经历」的标签与展环使用相同的 `ring` 顺序。修改 `title` 会同时更新标签和展环标题。妈祖小岛用 `sceneTitle` 作为展环标题，保留游戏原名《妈祖寄福》。下方的图文卡片和 3D 展台共用版式。优先用 `sceneCover` 展示模型细节，其次用 `cover`。点击封面或主按钮可以打开正中的项目。标签支持横向滑动、左右方向键、Home 和 End。手动选定后有约 11 秒停留时间，悬停或用键盘聚焦时继续停留，视频仍可播放。

下表列出当前的 13 件展品，实际顺序以 [content.js](../content.js) 为准。展环默认停在当前项目，预览可独立播放和暂停。横滑一次换一件，刻度线可点选或拖动。点侧面作品把它转到正面，点击停稳的正面屏幕或标题进入原作。也可以用方向键切换，回车打开。主动开启「轮播」后每件停留约 11 秒，鼠标移入时暂缓，手选后关闭轮播。

《山海图鉴》的钟山烛龙和 Earth Online 的 3D 展厅实时渲染。加载期间先播静音实录，不支持 WebGL 的设备沿用实录。问象室在正面直接载入当前案台，切出即卸载。其余作品使用录屏、截图或封面。离开首屏、切换标签页或打开搜索时暂停。右下角可手动暂停。启用系统的「减少动态效果」后，默认静止，直接打开链接。

点击站内作品，粒子会从点击处向外散开，再进入作品。按 Esc 可在跳转前取消。简历、电话、邮箱和站外原文直接打开。顶部的邮箱和电话可点击或复制，联系方式在 profile.js 更新。简历原件和联系方式分别维护。

| 顺序 | 直接打开作品 | 分享转台位置 |
|---|---|---|
| 01 | [Earth Online · 人生博物馆](https://suantou007.github.io/sc-site/earth/index.html) | [转到正面](https://suantou007.github.io/sc-site/?work=earth) |
| 02 | [妈祖小岛](https://suantou007.github.io/sc-site/mazu/index.html) | [转到正面](https://suantou007.github.io/sc-site/?work=mazu) |
| 03 | [My Favorite Room](https://suantou007.github.io/sc-site/my-favorite-room/index.html) | [转到正面](https://suantou007.github.io/sc-site/?work=room) |
| 04 | [山海图鉴](https://suantou007.github.io/shanhai-tujian/) | [转到正面](https://suantou007.github.io/sc-site/?work=shanhai) |
| 05 | [跨年烟花地图](../fireworks/play/index.html) · [原版实录](../fireworks/index.html) · [微缩广场](https://suantou007.github.io/sc-site/#scenes/fireworks) | [转到正面](https://suantou007.github.io/sc-site/?work=fireworks) |
| 06 | [弦光工作室 · 飞越长卷 3D](https://suantou007.github.io/sc-site/stringlight/index.html) | [转到正面](https://suantou007.github.io/sc-site/?work=stringlight) |
| 07 | [林默故居](https://suantou007.github.io/sc-site/#scenes/linmo) | [转到正面](https://suantou007.github.io/sc-site/?work=linmo) |
| 08 | [月薪猫 · AI 口播实验](https://suantou007.github.io/sc-site/yuexinmao/index.html) | [转到正面](https://suantou007.github.io/sc-site/?work=yuexinmao) |
| 09 | [胖人许愿指北](https://www.bilibili.com/video/BV12tf2BdEne/) | [转到正面](https://suantou007.github.io/sc-site/?work=wish) |
| 10 | [问象室](https://suantou007.github.io/sc-site/wenxiang/index.html) | [转到正面](https://suantou007.github.io/sc-site/?work=wenxiang) |
| 11 | [本命星盘报告](https://suantou007.github.io/sc-site/assets/chart/index.html) | [转到正面](https://suantou007.github.io/sc-site/?work=natal-chart) |
| 12 | [视频调研 Skill](../assets/tool/index.html) · [调研报告节选](../assets/tool/report.html) · [Skill 源码](https://github.com/suantou007/diaoyan-skill) | [转到正面](https://suantou007.github.io/sc-site/?work=tool) |
| 13 | [PocketStore](https://suantou007.github.io/sc-site/#pocket) | [转到正面](https://suantou007.github.io/sc-site/?work=pocket) |

问象室共用一个展位，保留[答案之书](https://suantou007.github.io/sc-site/wenxiang/index.html?scene=answer)和[八卦 · 铜钱六爻](https://suantou007.github.io/sc-site/wenxiang/index.html?scene=coins)两个入口。旧展位链接 `?work=answer-book` 和 `?work=bagua` 都会选中问象室，旧详情链接 `#answer-book` 和 `#bagua` 仍可直接进入相应玩法。

## 作品列表

[从展台开始浏览](https://suantou007.github.io/sc-site/#scenes)。桌面端的工具一行两件，页尾的视频与趣味实验一行三件。窄屏下工具改为单列，趣味实验保留两列。

编辑室里的「卡片补充说明」对应 content.js 的 detail 字段，可选填玩法、功能或实际成果。它与一句话介绍一起显示在作品卡片上，也可以被站内搜索找到。正文保留在详情页，文档、年度信和个人档案沿用各自的版式。

### 更新图文样例

- Earth Online 从 0.6.2（构建 47）的 3D 展厅录制《沿途的光》。更换展览时同时更新 `scripts/earth/show.tsx` 和 `assets/earth/` 中的实录与截图。正式站和展环预览共用同一个展厅。
- 视频调研 Skill 的 `workflow.mp4` 和静态预览 `workflow.webp` 同屏展示录屏输入、自动分析和报告输出。首屏下方的 `excerpt.webp` 对应 03:10 的运镜截图。演示页在 `assets/tool/index.html`，保留原始报告节选 `report.html` 和旧版预览 `libtv.mp4`。更新示例时请核对截图、时间点和公开范围。
- 妈祖小岛的 `mazu/original.webp` 与游玩数据来自造世界原版，其他配图、实录和试玩入口来自 Three.js 网页版。
- 月薪猫的两个片段取自同一段稿子，V12 为 17.88 秒，V18 为 16.16 秒。更新时同步更换 MP4、VTT 和封面，按两份字幕的第 5 至 7 句更新 `yuexinmao/index.html` 中的试听起止秒数和 `voice.js` 里的两行波形。每行 80 根柱子，取对应片段等长分段的均方根振幅。首页的 `voice.mp4` 依次对比两段人声，`voice.webp` 与 `take.webp` 分别用于展环静帧和项目介绍。原片按 −36 dB 测得“就好了”后的停顿约 0.54 秒和 0.37 秒。更新时要同步校准波形、时间标记和静帧。
- 弦光 `stringlight/flight.mp4` 为《落拍》的纯画面节选。伞街、海湾、夜城、星海各 4 秒，在原片中的起点依次为 4.40、51.80、77.60、130.30 秒。每段的画面落点见 `flight.js` 的 `cues`，以毫秒计。替换时保留无音轨导出，校准点位，并更新 `flight.webp` 封面和 `timing.webp` 演示截图。

## 换一件作品

在本地编辑室选中一条内容，填写作品原始链接，选择横向封面或添加 MP4 预览，然后设置「首页展环位置」。从环外换入新作品时，原作品仍在下方栏目。环上的两件作品会互换位置。只想更新文档时，选「仅在下方栏目展示」即可。

位置由 content.js 每条内容的 ring 数字控制。分享链接使用 id，移动作品后原链接依然有效。未提供专门的作品网址时，依次使用公开代码仓库、视频原片、展台上的场景或站内正文作为入口。

## 播放、链接与素材

- 页尾的趣味实验点按播放，一次只播放一条。其余卡片的视频进入画面一半时自动静音循环，滚出视口或切换标签页后暂停。点击画面可以暂停或继续，右下角可放大。系统开启「减少动态效果」时点按播放。B 站等平台链接沿用原站播放器。

- content.js 管理作品、文档、外链、正文和排序。id 保持不变，已分享的详情链接就能沿用。文档与作品可通过 related 字段互相推荐。
- 编辑室的「预览视频」可以粘贴 MP4 或 WebM 直链，作品链接单独填写。B 站等平台的播放页地址请填在「作品或文档链接」。本地视频可放在 assets 文件夹里，填入 ./assets/文件名.mp4 并一起提交视频文件。
- GitHub Pages 兼容 #games、#fun、#self、#docs 和 #all 链接，直接跳到首页对应部分。letter/ 下为年度信原文网页和四页 PDF。
- 房间便签留在访问者的浏览器里。Earth Online 允许访客在本次参观中编辑示例展墙。弦光网页版可手动微调四段画面的落点。另有四套实时光效支持导入本地音频，自动识别重拍和 MP4 导出属于桌面版。PocketStore 卡片使用产品示意插画。
- profile.js 管理「关于我」的介绍和 GitHub 地址。resume.html 按原简历两页展示。更新时使用[两页简历生成工具](../scripts/resume/README.md)，一并生成预览、原件和文字链接。
- 首页沿用展厅深色背景。视频声音只在有声作品自己的播放器中控制。
- 站点文件公开可见，发布前请确认文字、链接及附件适合公开。
- 使用 Lucide 界面图标及 Three.js 展示模型，许可见 assets/LUCIDE-LICENSE.txt 和 museum/THREE-LICENSE.txt。


## 问象室和山海图鉴的展示素材

- `assets/wenxiang/moonlight.webp` 和 `moonlight.mp4` 是案台封面和实际录屏。展环用实时子页面，项目卡片用录像。检查 `?work=wenxiang`、`?scene=answer` 和 `?scene=coins`，并从两种入口返回。
- `assets/shanhai/field.mp4` 收录章莪山落爪扬尘与观水双鳐。`pounce.mp4` 是 16∶5 的单条双画面慢放，左旧右新，每侧 8∶5。影片旁的同名 WebP 用于首帧。切换版本时复用同一个播放器，播放按钮与进度条在 [home.js](../site/home/home.js) 的 `wireMotionPlayer`。替换时可用同名路径，若改路径要同步更新播放器。保留 `#scenes/shanhai` 的烛龙模型和正式版试玩链接。
