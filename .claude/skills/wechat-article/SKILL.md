---
name: wechat-article
description: 将 xiaolin-life 的 Hugo Page Bundle 或普通 Markdown 转为公众号渠道稿及内联样式 HTML；使用从 xiaolin-docs 借鉴的蓝灰模板，保留图片、表格与图注，支持格式审查、生成及已有稿件润色。
---

# 微信公众号文章

从已有 Origin 生成渠道稿，或润色已有渠道稿。不编造亲历，不因排版改写事实；发布动作按用户授权范围执行。

## 模板与来源

- 内容模板：[assets/article.md](assets/article.md)。正文保留原稿结构，参考资料按需保留；不强加技术文章的固定章节。
- 排版模板：[assets/theme.json](assets/theme.json)，名称 `docs-blue-gray`。正文 15px／1.8；二级标题居中、蓝色编号和灰蓝线；三级标题 15px 深蓝；表格 14px；图注 13px。
- HTML 页面壳：[assets/page.html](assets/page.html)。`{{title}}` 为转义后的标题，`{{body}}` 为已内联样式的正文，复制按钮在正文选区外。
- 借鉴 xiaolin-docs 的 `wechat-publisher`、`references/format-collection.md` 和 `scripts/render-wechat.mjs`（2026-11-22 快照）。只移植模板和流程，不导入其账号、鸟抬头图、系列结构和品牌口号；不依赖兄弟仓库运行。
- 源项目的微信验收记录不自动代表生活站已验收。实际能力及限制见 [格式契约](references/formats.md)，操作流程见 [SOP](../../../docs/wechat-sop.md)。

## Generate

1. 读取 Origin，清点标题、正文图片、图注、表格及特殊语法。
2. 按格式契约判断支持范围。表格保留原结构，超出上游验收范围列入报告，不自动拆分或改成文字。
3. 直接转换 Hugo 原稿，或先按内容模板整理 `wechat.md`。文案改编与格式转换分开；通用转换器不含 CABO 等具体文章的字符串替换。
4. 在项目根目录运行：

   ```bash
   node .claude/skills/wechat-article/scripts/export.cjs content/life/table-game/cabo/index.md exports/cabo
   ```

5. 检查 `wechat-review.json`，比对原稿，完成本地视觉核对；正式分发前按 SOP 核验自有 CDN 图片。

依赖项目现有 markdownlint-cli2 所带的 markdown-it；脚本不运行远程安装、不上传图片、不发布。

## Polish

用户要求润色渠道稿时修改已生成的 `wechat.md`，不默认覆盖 Origin。重新导出到同一目录；同目录的图片清单只反映当次输入，`media/` 历史文件不自动删除。改动后重新检查，不能沿用旧稿件的后台验收结论。

## 输出契约

| 产物 | 格式与用途 |
| --- | --- |
| `wechat.md` | UTF-8 Markdown，唯一 H1；保留正文与图片引用，供继续编辑 |
| `wechat.html` | HTML5 浏览器预览及富文本复制页面，唯一正式 HTML 页面入口 |
| `wechat-body.html` | 仅正文的 HTML fragment，真实 table/img，元素内联样式，无正文脚本或外部 CSS |
| `media/`、`images.json` | 本地 PNG/JPEG/WebP 副本与图片清单；HTTPS 图片保留原地址 |
| `wechat-review.json` | 静态生成结果、范围警告、图片分发状态与各阶段未验证项 |

转换目标是微信公众号可粘贴的 HTML 富文本，不是 Markdown 源码、微信 API 请求或已发布文章。本地图片版本仅为预览；正式方案沿用自有 CDN → Chrome 全文复制 → 微信粘贴，不默认增加微信素材库上传步骤。
