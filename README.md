<div align="center">

# 小林的生活

[![Stars](https://img.shields.io/github/stars/xiaolinstar/xiaolin-life?style=for-the-badge&logo=github)](https://github.com/xiaolinstar/xiaolin-life/stargazers)
[![Forks](https://img.shields.io/github/forks/xiaolinstar/xiaolin-life?style=for-the-badge&logo=github)](https://github.com/xiaolinstar/xiaolin-life/network/members)
[![Issues](https://img.shields.io/github/issues/xiaolinstar/xiaolin-life?style=for-the-badge&logo=github)](https://github.com/xiaolinstar/xiaolin-life/issues)
[![Last Commit](https://img.shields.io/github/last-commit/xiaolinstar/xiaolin-life?style=for-the-badge&logo=git)](https://github.com/xiaolinstar/xiaolin-life/commits/main)

[![Website](https://img.shields.io/badge/网站-xiaolin.fun-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://xiaolin.fun/)
[![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-预览-181717?style=for-the-badge&logo=github)](https://xiaolinstar.github.io/xiaolin-life/)

[![CI](https://img.shields.io/github/actions/workflow/status/xiaolinstar/xiaolin-life/ci-ghcr.yml?branch=main&style=for-the-badge&logo=githubactions&logoColor=white&label=CI)](https://github.com/xiaolinstar/xiaolin-life/actions/workflows/ci-ghcr.yml)
[![Pages Deploy](https://img.shields.io/github/actions/workflow/status/xiaolinstar/xiaolin-life/pages.yml?branch=main&style=for-the-badge&logo=githubactions&logoColor=white&label=Pages)](https://github.com/xiaolinstar/xiaolin-life/actions/workflows/pages.yml)
[![CD](https://img.shields.io/github/actions/workflow/status/xiaolinstar/xiaolin-life/cd-ghcr.yml?style=for-the-badge&logo=githubactions&logoColor=white&label=CD)](https://github.com/xiaolinstar/xiaolin-life/actions/workflows/cd-ghcr.yml)

[![Hugo](https://img.shields.io/badge/Hugo-0.168.0%20extended-FF4088?style=for-the-badge&logo=hugo&logoColor=white)](https://gohugo.io/)
[![Blowfish](https://img.shields.io/badge/Theme-Blowfish-0891B2?style=for-the-badge)](https://blowfish.page/zh-cn/)
[![pnpm](https://img.shields.io/badge/pnpm-9.15+-F69220?style=for-the-badge&logo=pnpm&logoColor=white)](https://pnpm.io/)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)

**南京生活 · 轻松办公 · 城市探索 · 日常思考**

[🌐 访问站点](https://xiaolin.fun/) · [📖 本地开发](#本地开发) · [🚀 部署说明](#部署) · [💬 提交 Issue](https://github.com/xiaolinstar/xiaolin-life/issues)

</div>

---

`xiaolin-life` 是基于 **Hugo + Blowfish** 构建的个人生活静态站点，记录南京生活、轻松办公、城市探索与日常思考。

## 内容板块

### 南京生活

- 风景名胜：朝天宫、南京博物馆、中山陵等城市地标探索
- 南京高校：南京大学、南京师范大学等高校巡礼
- 桌游聚会：阿瓦隆、掼蛋、谁是卧底、升级等桌游体验
- 生活思考：人人都是博主、内容仓库等生活感悟

### 轻松办公

- Thunderbird 邮件管理：多邮箱统一管理与收件箱整理
- Markdown 写作：易读易写的文档写作工具
- Linux 学习：系统学习路线与经验记录
- Mac 办公体验：Mac 系统下的高效办公配置

### 饮品测评

- DrinkZen 多品牌饮品页（瑞幸、星巴克、Tim Hortons、Manner、喜茶等），运营流程见 [DrinkZen 运营](#drinkzen-运营)

### 影评

- 电影与剧集评价：《霸王别姬》《肖申克的救赎》《阿甘正传》《千与千寻》《白色巨塔》等

## 技术栈

[![Hugo](https://img.shields.io/badge/Hugo-0.168.0%20extended-FF4088?style=flat-square&logo=hugo&logoColor=white)](https://gohugo.io/)
[![Blowfish](https://img.shields.io/badge/Blowfish-v3.9.0-0891B2?style=flat-square)](https://blowfish.page/zh-cn/)
[![Nginx](https://img.shields.io/badge/Nginx-Alpine-009639?style=flat-square&logo=nginx&logoColor=white)](https://nginx.org/)
[![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-CI/CD-2088FF?style=flat-square&logo=githubactions&logoColor=white)](https://github.com/xiaolinstar/xiaolin-life/actions)

| 类别 | 说明 |
| --- | --- |
| 静态站点 | Hugo 0.168.0（Extended，版本见 `.hugo-version`） |
| 主题 | [Blowfish](https://blowfish.page/zh-cn/)（git submodule） |
| 搜索 | 项目定制检索 + Fuse.js 英文容错 |
| LLM | 构建时自动生成 `llms.txt` / `llms-full.txt` |
| 部署 | GitHub Actions · rsync · Docker Compose（nginx） |

## 本地开发

需要 Hugo Extended（版本由 `.hugo-version` 锁定）和 Node.js 20+、pnpm 9+。首次运行 `bash bin/install-hugo.sh` 安装项目本地 Hugo，再运行 `pnpm run site:dev`。

```bash
# 克隆（含 Blowfish 主题 submodule）
git clone --recurse-submodules https://github.com/xiaolinstar/xiaolin-life.git
cd xiaolin-life

# 已有仓库时初始化 submodule
git submodule update --init --recursive

# 安装依赖（自动触发 husky prepare）
pnpm install

# 启动开发服务器（热更新）
pnpm run site:dev

# 或直接使用 Hugo
hugo server -D
```

## 开发工具

### Lint

```bash
pnpm run lint          # markdownlint-cli2（CI 必跑）
pnpm run lint:fix      # 自动修复可修项
pnpm run format        # = lint:fix（别名）
pnpm run format:check  # = lint（别名）
```

规则配置：[.markdownlint-cli2.jsonc](.markdownlint-cli2.jsonc)（默认禁用 MD013 行长、MD024 重复标题、MD033 内联 HTML、MD034 裸 URL、MD036 emphasis 作标题、MD041 首行必为标题、MD060 表格对齐）。lint 范围以配置的 `globs` 为准，含 `AGENTS.md`、`CLAUDE.md`、`README.md`、`docs/**`、`content/**`、`sre/**`、`.claude/**`；内容站只有 markdownlint 一种格式工具，所以 `format` 与 `lint` 等价。

### Git hooks（Husky + commitlint + lint-staged）

`pnpm install` 自动触发 `prepare` 脚本初始化 Husky。

```bash
# 必须本机安装 gitleaks（commit 前阻断式 secret 扫描）
brew install gitleaks  # macOS
# Linux: https://github.com/gitleaks/gitleaks#installation
```

hook 行为：

- **pre-commit**：gitleaks 暂存区扫描 + lint-staged（对 `*.md` 跑 `markdownlint-cli2 --fix`）
- **commit-msg**：commitlint（Conventional Commits，subject ≤ 100 字符）

绕过 hook 会在 CI 阶段被阻断——详见 [dev-standards CI 最低门槛](https://github.com/xiaolinstar/dev-standards/blob/main/playbook/ci-minimum-gate.md)。

### CI / CD 门禁

- `ci-ghcr.yml`：gitleaks → lint → Docker 构建推送（必选 4 项均覆盖）
- `cd-ghcr.yml`：仅 main 推送 CI 成功后自动部署，配置与镜像绑定同一提交
- `pages.yml`：GitHub Pages 预览构建
- `media-verify.yml`：内容变更触发 CDN URL 健康检查

## 目录结构

```text
config/           Hugo 配置（站点、主题、菜单、中文语言）
content/          全部 Markdown 内容
  drinkzen/       饮品测评（多品牌）
  life/           生活记录
  office/         轻松办公
  screen/         影评
  articles/       文章索引页
  categories/     分类页
  about/          关于页面
data/             Hugo 数据（发布台账、DrinkZen 运营、检索配置）
static/assets/    站点级小资源（SVG 等；大图见 content/.../gallery/）
themes/blowfish/  Blowfish 主题
layouts/          自定义布局（ICP 备案、llms.txt）
assets/img/       Hugo 管道资源（占位图、SVG 封面）
scripts/          构建与迁移脚本
docs/             MEDIA-OSS.md（COS 部署）、MEDIA-STANDARDS.md（作者规范）
sre/forward/      内容规划
```

日常运营：在 `content/` 新建 Page Bundle，**原图 / 原视频放同目录 `gallery/`**，上传 COS 后 Markdown 用 COS/CDN URL；`gallery/` 不进 Git。详见 [docs/MEDIA-STANDARDS.md](docs/MEDIA-STANDARDS.md) 与 [docs/MEDIA-OSS.md](docs/MEDIA-OSS.md)。

### 媒体写法示例（Blowfish shortcodes）

```markdown
<!-- 图片轮播 -->
{{</* carousel images="gallery/*" interval="3000" */>}}

<!-- 图集 -->
{{</* gallery */>}}
  {{</* figure src="gallery/01.jpg" caption="说明" figureClass="grid-w33" */>}}
{{</* /gallery */>}}

<!-- 本地视频 -->
{{</* video src="gallery/walk.mp4" poster="gallery/cover.jpg" caption="沿江散步" */>}}
```

## 构建

```bash
pnpm run build
```

产物输出到 `public/`。搜索使用 Hugo 生成的 `index.json` 和浏览器端检索，Fuse.js 用于英文拼写容错；不使用 Pagefind。文章目录位于 `/articles/`，搜索与内容组织说明见 [查找文章](docs/content-search.md)。

## DrinkZen 运营

饮品内容与两平台共用 plog 按 [DrinkZen Skill](.claude/skills/drinkzen/SKILL.md) 维护。数据缺失处理见 [证据方案](.claude/skills/drinkzen/references/search-guide.md)，发布、纠错与复盘见 [运营闭环](.claude/skills/drinkzen/references/operations.md)。

```bash
pnpm run drinkzen:status
```

本地台账位于 `data/drinkzen-operations.json`；未登记不等于未发布，需补核真实链接与后台产品 ID。该工具不执行线上发布或后台写入。

## 部署

### GitHub Actions

- `.github/workflows/ci-ghcr.yml`：Docker 多阶段构建（Hugo → nginx 镜像）并推送到 GHCR
- `.github/workflows/cd-ghcr.yml`：按提交 SHA 部署配置与镜像
- `.github/workflows/pages.yml`：部署到 GitHub Pages

CD 流程（容器化，无 scp）：

1. 只接受本仓库 `main` 推送的成功 CI；部署串行执行，不中断进行中的部署。
2. 先拉取该提交的 `sha-<完整 SHA>` 镜像，成功后将服务器 Git 检出到同一 SHA（detached HEAD）。
3. 设置 `WEBSITE_IMAGE_TAG=sha-<完整 SHA>`，执行 `docker compose up -d` 并等待健康检查通过。

手动触发 CD 仅支持 `main`，对应提交须已完成 CI 镜像推送，否则在更新服务器配置前失败。服务器后续同步由 CD 的 fetch / checkout 完成，不再使用 `git pull`。

CI 推送到官方 `ghcr.io`。CD 在 GitHub runner 上认证、拉取同一 SHA 的镜像，压缩后通过 SSH 传到服务器；服务器校验 SHA-256 并本地加载，再启动 Compose（`--pull never`）。镜像名仍沿用 `compose.yaml` 中的南大镜像前缀，但自动部署不再依赖服务器访问镜像仓库。拉取、传输或校验失败时，不停止旧容器。

静态站点由 **Dockerfile** 在 CI 中构建并打入镜像，服务器不挂载 `site/` 目录。

GitHub Actions Secrets（自托管 CD）：

- `SERVER_HOST`、`SERVER_USER`、`SERVER_PASSWORD`

### Docker Compose

服务器使用 **GHCR 镜像（南大加速源）+ nginx 配置挂载**：

```yaml
# compose.yaml
image: ghcr.nju.edu.cn/xiaolinstar/xiaolin-life:main
```

```bash
docker compose pull && docker compose up -d
```

**现网默认**：网站容器监听宿主机 `80/443`，容器内 nginx 终结 SSL（`compose.yaml`）。

**121 + gateway 同机（现网）**：`compose.behind-gateway.yaml` 发布宿主机 `8080:80`（供 gateway 经 `host.docker.internal` 访问；安全组勿对公网开放 8080），TLS 由 [xiaolin-gateway](https://github.com/xiaolinstar/xiaolin-gateway) 终结。自动 CD 与手动 CD 默认均为 `behind-gateway`；仅回退时选手动 `direct-tls`（须先停 gateway）。清单见 [docs/GATEWAY-121-COLOCATE-CHECKLIST.md](docs/GATEWAY-121-COLOCATE-CHECKLIST.md)。

CD 默认服务器目录：`~/AgentProjects/xiaolin-life`

## 媒体资源（腾讯云 COS + CDN）

游记大图与视频放 COS + CDN 加速，Git/镜像只保留页面。详见 [docs/MEDIA-OSS.md](docs/MEDIA-OSS.md)。

## 主题升级

`themes/blowfish` 为 [Blowfish](https://github.com/nunocoracao/blowfish) 的 git submodule（跟踪 `main` 分支）。

```bash
git submodule update --remote --merge themes/blowfish
pnpm run build   # 验证构建
git add themes/blowfish && git commit -m "chore: bump blowfish theme"
```

## 从 Jekyll 迁移

已于 2026-06 完成迁移至 Hugo + Blowfish，URL 路径保持不变（如 `/life/places/nanjing-museum/`）。
