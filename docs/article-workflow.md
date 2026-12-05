# 文章技能与发布记录

## 当前入口

| 场景 | 使用的 skill | 职责与输出 |
| --- | --- | --- |
| 新建生活、办公文章 | [article-create](../.claude/skills/article-create/SKILL.md) | 仅创建 life/office Page Bundle 草稿，不负责社媒改写 |
| 电影、剧集评价和剧照 | [screen-review](../.claude/skills/screen-review/SKILL.md) | 创建、讨论、审查 screen 原稿；剧照规则归此维护 |
| 上传图片、CDN 校验 | [media-publish](../.claude/skills/media-publish/SKILL.md) | 只处理媒体，不改写正文、不推定文章已发布 |
| 已有正文转公众号 | [wechat-article](../.claude/skills/wechat-article/SKILL.md) | 渠道稿、内联 HTML、摘要、封面和检查记录；影视使用 screen 分支 |
| 饮品页及专属分发 | [drinkzen](../.claude/skills/drinkzen/SKILL.md) | 沿用饮品自己的内容、plog 和运营台账，避免纳入通用影评流程 |

## 流程边界

写作与原稿审查 → 选图及来源核对 → COS/CDN 上传校验 → 渠道适配 → 作者确认与平台预览 → 实际发表 → 更新台账。

一次请求可连续使用多个 skill，但每份规范只在所属入口维护。剧照规则在 screen-review，上传规则在 media-publish，微信格式与模板在 wechat-article。站点 `draft: false`、本地 Git 提交、推送部署与微信公众号发表是不同事件，不互相推导。

## 收敛记录

- 新增 screen-review，以《肖申克的救赎》为写作结构范例，覆盖电影和剧集。
- 原 film-stills 合并到 screen-review/references/stills.md，删除独立入口与注册。
- 删除未启用、没有实际转换能力的 origin-distribute 占位入口；未来有明确的小红书或其他非饮品分发需求时，再建立可执行的渠道方案。
- 保留 article-create、media-publish、wechat-article 的实际能力，不重新引入包揽建稿、上传、改写和发布的 article-publish。
- 外部 baoyu、wenyan、CodeBuddy 工具不在本项目此次清理范围，不因本机安装就认定曾用于某篇文章。
- docs/superpowers 等历史归档保留当时的技能名称，不作为当前操作入口。

## 发布台账

非饮品文章统一记录在 [data/article-publications.json](../data/article-publications.json)，不要只把已发表事实放在被 Git 忽略的 exports/。

- 主键是 Origin 路径；各平台独立记录 prepared、ready 或 published。
- prepared：本地渠道材料已生成；ready：作者确认且所需检查完成；published：实际发表已观察到，或用户明确确认。
- 用户明确确认已发表时，可以记录 published，即使链接暂缺；confirmation 写清依据，未知的 published_at、url、published_source_sha256 留 null。
- confirmed_on 是获知或确认日期，不是发表日期。不能用站点 front matter 的 date 补微信公众号发表时间。
- 已发表并不证明当前 Origin 与发表版本一致，缺少当时版本时不绑定当前文件哈希。
- 微信粘贴、保存重开、手机预览分别记录，不能由 published 自动补齐检查结果。
- 真实公众号发表 URL 后续补到该台账；不编造平台文章地址。

饮品继续使用 data/drinkzen-operations.json，避免出现两份互相矛盾的运营事实源。
