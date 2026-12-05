# 技能安装指南

## 技能目录结构

本项目统一使用 `.claude/` 目录管理所有技能：

```css
.claude/
├── rules/          # 规则文件
│   └── core.md
└── skills/         # 技能文件
    ├── find-skills/
    ├── gh-cli/
    ├── git/
    └── nano-banana-2/
```

## 技能来源

### 1. GitHub 技能

通过 GitHub 仓库安装的技能，记录在 `skills-lock.json`：

```json
{
  "source": "owner/repo",
  "sourceType": "github",
  "computedHash": "..."
}
```

### 2. SkillHub 技能

通过 SkillHub 安装的技能，记录在 `skills-lock.json`：

```json
{
  "name": "Skill Name",
  "zip_url": "https://lightmake.site/api/v1/download?slug=xxx",
  "source": "skillhub",
  "version": "1.0.0"
}
```

## 安装新技能

### 从 GitHub 安装

1. 下载技能到 `.claude/skills/`
2. 更新 `skills-lock.json`：

```bash
# 示例
cp -r /path/to/skill .claude/skills/skill-name
```

1. 在 `skills-lock.json` 中添加记录：

```json
{
  "skill-name": {
    "source": "owner/repo",
    "sourceType": "github",
    "computedHash": "sha256-hash"
  }
}
```

### 从 SkillHub 安装

1. 下载技能到 `.claude/skills/`
2. 更新 `skills-lock.json`：

```json
{
  "skill-name": {
    "name": "Skill Name",
    "zip_url": "https://lightmake.site/api/v1/download?slug=xxx",
    "source": "skillhub",
    "version": "1.0.0"
  }
}
```

## 技能迁移

`skills-lock.json` 保证了技能的可迁移性：

1. **克隆项目到新环境**
2. **读取 skills-lock.json** 获取所有技能信息
3. **自动下载/安装技能** 到 `.claude/skills/`

## 维护规则

1. **所有技能必须安装在 `.claude/skills/`**
2. **每次安装/更新技能后，必须更新 `skills-lock.json`**
3. **删除技能时，同步从 `skills-lock.json` 中移除**
4. **不要手动修改 `skills-lock.json` 中的 `computedHash`**

## 当前技能列表

文章任务按 [文章工作流](../docs/article-workflow.md) 路由。

| 技能名称 | 使用场景 | 规范入口 |
| --- | --- | --- |
| article-create | 生活、办公草稿骨架 | [SKILL.md](skills/article-create/SKILL.md) |
| screen-review | 电影、剧集评价、剧照选取 | [SKILL.md](skills/screen-review/SKILL.md) |
| media-publish | COS/CDN 上传与校验 | [SKILL.md](skills/media-publish/SKILL.md) |
| wechat-article | 已有正文转公众号，包含影视分支 | [SKILL.md](skills/wechat-article/SKILL.md) |
| drinkzen | 饮品页、plog、饮品运营记录 | [SKILL.md](skills/drinkzen/SKILL.md) |
| find-skills | 查找外部技能 | [SKILL.md](skills/find-skills/SKILL.md) |
| gh-cli | GitHub 操作 | [SKILL.md](skills/gh-cli/SKILL.md) |
| git | 版本控制 | [SKILL.md](skills/git/SKILL.md) |
| nano-banana-2 | 指定该工具的图像生成 | [SKILL.md](skills/nano-banana-2/SKILL.md) |

film-stills 已合并到 screen-review 的剧照参考；origin-distribute 占位已删除。历史 article-publish 已改为 article-create，wechat-article-writer 已删除，不作为当前入口。

非饮品文章的跨平台发表记录保存在 [data/article-publications.json](../data/article-publications.json)，不放在 skill 正文中，也不只保存在被忽略的 exports/。
