# 用另一个账号接手 sc-site

按 [README](README.md) 启动一次本地站点。能打开首页、编辑室和一件互动作品，就可以开始改动。首次内容修改可以只改一句简介，完整走一遍下面的流程。

## 选择协作方式

| 当前账号 | 使用方式 |
| --- | --- |
| 对原仓库有写权限 | 克隆原仓库，在自己的分支工作，向原仓库的 `main` 提 PR |
| 只有读取权限 | [创建 Fork](https://github.com/suantou007/sc-site/fork)，克隆自己的 Fork，向 `suantou007/sc-site:main` 提 PR |

`git remote -v` 可核对推送目的地。多人共用一台电脑时，另建工作目录，在新目录用 `git config --local user.name` 和 `git config --local user.email` 查看或设置提交署名。GitHub 登录身份与提交署名分开管理。Fork 在开工前通过 GitHub 的 Sync fork 同步上游。

## 从分支到上线

1. 在干净的本地仓库里从最新主分支开始。分支名描述本次工作，例如 `content/add-room-notes`、`fix/mobile-ring`。
2. 按[内容指南](docs/content.md)修改条目，或按[目录地图](docs/architecture.md)修改对应模块。多人同时改 `content.js` 时按条目 ID 合并，确认展环位置没有冲突。编辑室若提示磁盘已变化，先导出自己的版本到仓库外，拉取最新数据后再合并。
3. 按下方清单验证。只暂存这次要公开的文件，查看差异后推到自己的分支。

```sh
git switch main
git pull --ff-only
git switch -c content/add-room-notes
```

编辑完成后，以下命令以只改作品介绍为例。新增本地素材时把对应文件也加入暂存区。

```sh
python3 scripts/check_site.py
git status --short
git add content.js
git diff --cached --check
git diff --cached
git commit -m "补充房间的交互说明"
git push -u origin HEAD
```

4. 在 GitHub 创建 Pull Request，目标选原仓库的 `main`。写清修改原因、影响的页面和验证结果。改变路由、栏目、交互原则或发布方式时，在[决策记录](docs/decisions.md)补一条理由和影响。
5. 检查 [Check site](https://github.com/suantou007/sc-site/actions/workflows/check-site.yml) 的结果。合并后由 GitHub Pages 从 `main` 的根目录发布。[部署记录](https://github.com/suantou007/sc-site/deployments)可核对实际版本。PR 检查和 Pages 部署各自运行，合并前先核对检查结果。
6. 打开[正式站](https://suantou007.github.io/sc-site/)，用无痕窗口复查刚改过的页面和一个旧分享链接。如读到缓存，先强制刷新，再核对线上资源版本和部署提交。

## 验证清单

每次运行 `python3 scripts/check_site.py`。它离线检查内容格式、ID、关联、展环、媒体路径，以及首页、编辑室和简历页的静态引用。外部网址的访问权限、动态加载和实际手感通过浏览器检查。GitHub 工作流还用 Node 检查站点脚本语法。

| 修改位置 | 在浏览器中验证 |
| --- | --- |
| 内容与链接 | 看新增或下架的条目，搜一次标题。分别点原作、源码、详情入口，核对目标与外链权限 |
| 展环与预览 | 打开 [指定作品](http://127.0.0.1:8000/?work=earth)，确认居中。悬停暂停，移开续转，一次横滑只切一件，回车进入，返回后检查位置 |
| 首页和卡片 | 电脑、窄屏手机各看一次深浅色。纵向滚动检查文字、视频静音播放和离屏暂停，再打开和关闭弹窗 |
| 编辑室 | 修改作品栏目和补充说明，切换条目再返回，导出到临时目录并检查数据。保存后刷新首页 |
| 简历与子站 | 逐个打开改过的公开地址。简历检查两页缩放、链接与下载，3D 子站检查首次进入、返回和静态回退 |

## 跨年烟花地图 · 接手时待确认

本次接手的是[网页单人试玩](fireworks/play/)。[多人版实录](fireworks/)单独保留。请维护者确认后，直接把下面的问题改成操作说明。

**请先确认首次进入广场时画面是否停住。** 在 `67062f3` 用本地 Chrome 从首页展环进入，或在模拟触屏下直开试玩，都出现了广场画面，但点击「看烟花秀」后倒计时为空。控制台报错 `Cannot read properties of undefined (reading '0')`，位置在 [truss-rig.js 第 128 行](fireworks/play/plaza/truss-rig.js#L128)。

[首帧和后续帧](fireworks/play/game.js#L244-L260)分别取自 `performance.now()` 和动画回调。按当前逻辑依次传入 1000 ms 和 970 ms，累计时间会变成 −0.014 秒，[灯光配色下标](fireworks/play/plaza/truss-rig.js#L145-L146)变成 −1，可复现同一错误。能否让首帧也由 `requestAnimationFrame` 启动，并复测冷启动后的移动和倒计时？

1. **在哪里改玩法？** [主程序](fireworks/play/game.js)和[广场、烟花与演出脚本](fireworks/play/plaza/)可以直接在这里维护吗？如果还会从原工程同步，哪些文件会被覆盖，怎样保留网页版的改动？
2. **怎样复现蓝鲸的构建？** 试玩直接加载[蓝鲸源码](scripts/scenes/fireworks.mjs)，展台和近看使用打包文件。[构建说明](docs/architecture.md#场景预览)指定了 Three.js 版本，能否补上当前使用的 Node.js、esbuild 版本，以及在新电脑上重建并核对两份产物的命令？
3. **换电脑时去哪里看迭代理由？** 调整玩法或 80 秒烟花秀的节奏时，是否把原因、要保留的效果和对应 PR 写进[决策记录](docs/decisions.md)？尚未合并的改动，是否在草稿 PR 里注明工作分支、已验证的操作和剩余问题？
4. **哪些操作必须复测？** [自动检查](.github/workflows/check-site.yml)的脚本语法检查没有覆盖试玩目录。是否需要在电脑和触屏上验证五种烟花、放灯、上台跳舞、烟花秀与返回原入口？首页已移除浅色模式，上表的深浅色检查是否也应更新？

## 需要回退时

优先从已合并的 PR 使用 Revert，或在从最新主分支创建的修复分支上执行 `git revert <单个提交号>`。冲突时保留其他人的独立改动，复测后再提 PR。跨多个提交的变更按依赖关系从新到旧回退。已公开的文件可能仍存在于 Git 历史中，涉及密钥时另行撤销并更换。
