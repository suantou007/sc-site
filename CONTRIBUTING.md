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
| 首页和卡片 | 电脑、窄屏手机各检查一次文字和画面对比度。纵向滚动检查视频静音播放和离屏暂停，再打开和关闭弹窗 |
| 编辑室 | 修改作品栏目和补充说明，切换条目再返回，导出到临时目录并检查数据。保存后刷新首页 |
| 简历与子站 | 逐个打开改过的公开地址。简历检查两页缩放、链接与下载，3D 子站检查首次进入、返回和静态回退 |

## 跨年烟花地图

[单人试玩](fireworks/play/) · [分段实录](fireworks/) · [微缩广场](scripts/scenes/plaza-mini.mjs) · [线上展环](https://suantou007.github.io/sc-site/?work=fireworks)

1. **修改位置。** 卡片、展环与站点导航在本仓库改。玩法与演出由《跨年灯舞广场》主工程的共享 Base 维护，网页入口、微缩场景和实录在主工程的 `site/` 维护。游戏脚本 `fireworks/play/game.js` 是构建产物。有主工程权限的同学运行 `npm run preview:site`，再用 `npm run sync:site -- <个人站仓库路径>` 更新这里的交付文件。仅维护公开站时，把修复提交为 PR，请维护者同步回主工程，避免下次覆盖。
2. **核对差异。** 主工程的 `npm run check:site -- <个人站仓库路径>` 可逐项比对。站点先检查 `git diff`，保留 [Three.js 许可](fireworks/play/vendor/THREE-LICENSE.txt)。[蓝鲸](scripts/scenes/fireworks.mjs)、鲸身数据、微缩广场、[舞台地面](fireworks/play/plaza/stage-floor.js)和[零件](fireworks/play/plaza/parts.js)有变化时，按[构建说明](docs/architecture.md)重建两个展台包。可复现版本为 Three.js 0.183.2 和 esbuild 0.25.12。
3. **复测。** 冷启动后检查烟花铺、背包、仙女棒手绘、放灯、拍照和烟花秀倒数。电脑和触屏各切一次实录章节。直达试玩返回展台，带 `?from=foyer` 进入则返回烟花展位，关闭 WebGL 后从备用链接看实录也应保留这个来源。
4. **交接。** 在 PR 中记录来源版本和实测操作。改动玩法或演出节奏时，在[决策记录](docs/decisions.md)写明原因。保留[首帧时钟修复](https://github.com/suantou007/sc-site/commit/97d0505)，首帧与后续帧使用同一动画时钟，避免灯光配色出现负下标。

## 需要回退时

优先从已合并的 PR 使用 Revert，或在从最新主分支创建的修复分支上执行 `git revert <单个提交号>`。冲突时保留其他人的独立改动，复测后再提 PR。跨多个提交的变更按依赖关系从新到旧回退。已公开的文件可能仍存在于 Git 历史中，涉及密钥时另行撤销并更换。
