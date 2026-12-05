# Markdown 到微信公众号 SOP

## 模板和契约入口

使用项目 [wechat-article skill](../.claude/skills/wechat-article/SKILL.md)。内容骨架、排版参数、HTML 页面壳分别维护在该 skill 的 `assets/article.md`、`assets/theme.json`、`assets/page.html`。输入范围与目标标签详见 [格式契约](../.claude/skills/wechat-article/references/formats.md)。

模板借鉴 xiaolin-docs 的 wechat-publisher 和正式 render-wechat.mjs，采用蓝灰排版；不复用该项目的技术账号、抬头图或固定尾部。生活文章保留原有叙事结构。

## 1. 清点和编辑

1. 读取 Origin，检查工作区已有改动，不覆盖用户工作；原稿保持发布状态。
2. 记录正文表格数、图片数、顺序、图注及来源；封面独立于正文。
3. 按格式契约适配特殊语法，正文编辑与格式转换分开。未经授权不删图、拆表、删参考或改事实。
4. 标题与摘要单独提供；作者待办不进入正文。转换器不硬编码某篇文章的修改。

## 2. 图片准备

正式图片方案沿用 xiaolin-docs 已有约定：本地素材 → 自有 COS/CDN → Markdown/HTML 引用 CDN → Chrome 复制全文 → 微信粘贴。不要求微信转存或进入微信素材库，不把自有 CDN 引用视为待修复状态。

需要上传 COS 时使用 media-publish，按其流程上传、核验公开 URL，再更新渠道稿图片引用。转换器本身不上传图片；未完成 CDN 准备时，输出标为本地预览，不称为正式可分发稿。

SVG 使用核对后的 PNG；缺失则停止相关转换。每张图保留 alt、图注和位置。HTTPS 图仍需检查可访问性；不得把仅保留 URL 当作已核验。

## 3. 生成和本地核对

```bash
node .claude/skills/wechat-article/scripts/export.cjs content/life/table-game/cabo/index.md exports/cabo
```

1. 输出目录含 Markdown、HTML 预览页、正文 fragment、图片清单、媒体副本与 review 报告。
2. 对比表格数、图片数及原文顺序；检查所有图片路径、图注与来源。
3. 查看 wechat-review.json 的警告与分发状态。多列表格保留，但不自动继承上游两列表格验收结果；不靠缩字或隐藏内容规避问题。
4. 执行 Markdown lint、HTML 结构核对；用 Chrome 检查桌面及约 390px 宽度。工具不可用时如实记录未验证。
5. 润色已有渠道稿后重新导出，避免只更新一份 HTML。

## 4. 微信验收与交付

1. Chrome 打开 wechat.html，仅复制渲染后的正文；复制按钮不进入选区。不粘贴 HTML 源码。
2. 后台分别填写标题、摘要、封面，再粘贴正文。
3. 核对 CDN 图片、表格、图注、段落间距、参考资料和外链展示；外链显示与可点击性分别记录。
4. 保存草稿并重开，再用手机预览，确认图片、表格折行与正文一致。自有 CDN 显示无需证明微信已转存。
5. 报告分别记录生成、本地视觉、粘贴、保存重开与手机预览状态。只有实际观察到的环节才标为已验证；未进行发布不得写已发布。

输出放在已忽略的 exports/。转换和排版不自动授权发布，Origin 不因导出变更 draft 状态。

## 与创作及发布台账的关系

任务入口见 [文章工作流](article-workflow.md)。影视作品的讨论、原稿与剧照规则由 screen-review 维护；本 SOP 只负责公众号适配。发表后更新 [统一发布台账](../data/article-publications.json)，用户确认与平台观测分别记录，未知 URL、发表日期和发表版本保持空值。
