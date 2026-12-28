# 为什么这样改

给后续维护者的决策记录。新记录放在最前，写明当时的问题、做出的选择、需要保留的行为和对应 PR 或提交。普通文字修订直接看 Git 历史即可。

## 把旧展厅的四件模型放回走马灯

站主希望小房间、盘龙等旧模型和新作一起展示。分支 `content/return-miniatures` 从 [原版展台](https://github.com/suantou007/sc-site/commit/44de4a7) 恢复小房间、山海图鉴的龙、微缩农场与弦光花阵。加上此前已回到展台的 Earth Online 纪念物，旧版五组模型现已齐全。房间和龙排在最前面。农场只在 3D 栏目里展示模型，首页精选和游戏列表沿用原选择。

## 《问象室》共用一张案台，展环保留两个入口

[加入答案之书和八卦](https://github.com/suantou007/sc-site/commit/8dac53ca0269f003f3c57463dc441daac0763b93)。访客在展环上选了翻书或投币，打开后就应当能玩。两件作品共用 [wenxiang/](../wenxiang/) 下的原作，通过 [site-entry.js](../wenxiang/site-entry.js) 选择玩法。更新书页、铜钱或卦图时，只维护一份程序。封面和静音录屏分别放在两件作品自己的素材目录。

- 在 [content.js](../content.js) 保留 `answer-book` 和 `bagua` 两个 ID。点击「案台」可切换玩法。展环来的访客可以返回原展位，从列表或分享链接进入的访客可以回到「视频与趣味实验」。
- 链接只记录玩法及入口。问题和卦图留在当前页面，刷新后重新开始。三维铜钱使用随站提供的 Three.js 和 cannon-es，授权文件在 [vendor/](../wenxiang/vendor/)。浏览器缺少 WebGL 时使用 [平面铜钱](../wenxiang/flat-coins.js)。
- 更新后从展环和列表各走一次。检查静音预览随滚动启停、呼吸与翻页可跳过、逐次投币和一键成卦都能查看五卦图，最后检查两条返回路径。

## 恢复五座圆台一起旋转的展厅

站主希望在独立栏目里同时看到多件立体作品沿圆轨转动。[旧版展厅](https://github.com/suantou007/sc-site/commit/44de4a7) 的拱窗、镜面地板和金边圆台在 `content/scene-carousel` 分支重新启用。保留首屏作品展环和 [第 3 次合并](https://github.com/suantou007/sc-site/pull/3) 的单件交互，把它放在「近看作品」里。自动轮播只调整展台，手选才会更新分享地址。

## 单独浏览 3D 场景

访客想转到小岛背面或近看模型细节时，首屏展环只能切换作品。在 `content/3d-scenes` 分支中为首页增加独立的 [3D 场景栏](../site/scenes/gallery.js)。场景与原作共用条目，保留原作入口和首屏展环顺序。小岛和独立模型能转一整圈，Earth Online 则沿展墙移动，避免镜头穿墙。审核用的离线文件和个人批注留在仓库外。

## 让另一个账号可以独立接手

原先首页和旧博物馆共用同一目录，简历生成脚本在站外，几件作品的栏目硬编码在首页。接手人要同时理解旧展示、编辑器和本机文件，才能安全改一张卡片。

- [按职责拆分页面代码](https://github.com/suantou007/sc-site/commit/c7e6694)。首页、展环和编辑器归入 `site/`，公开 HTML 入口和内容清单留在根目录。一个作品可以同时属于「自我探索」主题、出现在「游戏与互动」栏目，并独立决定是否进展环。
- [清理旧展台](https://github.com/suantou007/sc-site/commit/bfa9961)。移出 18 个已无运行入口的旧展台脚本和截图，其中三份内嵌模型在 Earth Online 中有相同原件。保留曾分享的子站与仍供实时预览使用的文件。需要检查旧版本时，从上一提交 `c7e6694` 读取指定文件。
- [把检查和简历工具放进仓库](https://github.com/suantou007/sc-site/commit/81a21b5)。日常改内容只需标准库检查。只有换简历时才需要专用依赖。PR 和主分支沿用相同检查命令，发布方式维持 GitHub Pages。

## 作品按结果直接展示

[移除 InboxCapture](https://github.com/suantou007/sc-site/commit/071af4f) 和[缩减展环](https://github.com/suantou007/sc-site/commit/9bc6de4)明确了首页的选择范围。接手时为 8 件展环作品、8 张作品卡片和 14 条总内容。展环与卡片是两种视图，都会用到同一件作品。数量由内容清单决定。

云测试、Wayline、Pastoral Dreams、发版室和 InboxCapture 已从展示清单移除。以后同步 GitHub 仓库列表时保留这项人工选择。撤下展示后原项目仍可独立维护。

[改为纵向浏览](https://github.com/suantou007/sc-site/commit/702b4af)。访客进入小站时，希望快速确认做了什么、效果如何、在哪里能试。首屏下方直接展示作品，电脑左图右文，手机上图下文。年度信保留在「更多关于我」，首页的故事串场和窗台输入已撤下。

## 保留首屏体验与原作直达

[展环与实时预览](https://github.com/suantou007/sc-site/commit/42b8c5b)让访客在第一屏看到实际作品。鼠标悬停时暂停旋转，屏幕里的预览继续。点侧面作品转到正面，点正面进入原作。访客打开简历、电话和邮件时直接进入目标。

[触控板惯性修正](https://github.com/suantou007/sc-site/commit/0753504)解决单次滑动触发两次切换的问题。调整交互时要同时验证缓慢衰减的滚动事件与连续两次主动滑动。

[卡片视频自动播放](https://github.com/suantou007/sc-site/commit/adea31c)用于减少逐个点开的成本。进入视口一半后静音播放，离开或切换标签页时暂停。系统开启「减少动态效果」时由访客手动播放。
