# sc-site 工作约定

- 先读 [README](README.md) 和 [决策记录](docs/decisions.md)。改动前检查 `git status --short`，保留未提交工作。
- 站点直接从 `main` 根目录发布。保持相对路径、原始作品链接和既有内容 ID。项目结构与旧地址见[目录地图](docs/architecture.md)。
- 改作品从 `content.js` 开始，按[字段说明](docs/content.md)编辑。新增内容按需设置 `section` 和 `ring`，展示清单由站主选择。删除展示和删除源工程是两个独立操作。
- 主页和编辑室共享 `site/catalog.js`。新增内容字段时同步检查编辑、保存、搜索和离线校验。保持纯静态预览和文件导出能力。
- 公开简历按 [scripts/resume/README.md](scripts/resume/README.md) 生成。个人原稿、凭据和临时产物放在仓库外。子站构建文件与第三方授权按原来源维护。
- 运行 `python3 scripts/check_site.py` 和 `git diff --check`。按 [CONTRIBUTING](CONTRIBUTING.md) 检查受影响的实际入口，说明测试范围。需要多人协作时使用分支和 PR。
