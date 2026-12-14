# xiaolin-life 环境变量

真源分层见 [dev-standards env-management](https://github.com/xiaolinstar/dev-standards/blob/main/playbook/env-management.md)。

## 本仓库特点（内容站 + 媒体脚本）

站点容器 **不读** `.env`；`.env` 供本机 **COS 上传 / CDN 校验脚本** 使用。COS 凭证在 **`~/.cos.yaml`**（方案 A），不进入 `.env`。

| 层 | 放什么 | 路径 |
| ---- | -------- | ------ |
| L0 模板 | `COS_PREFIX`、`MEDIA_CDN_BASE` 等 | `.env.example` |
| L2 CD | SSH 部署 | 仓库 **Secrets**：`SERVER_*`（无 workflow 消费的 Variables） |
| L3 凭证 | SecretId / SecretKey | **`~/.cos.yaml`**（coscli） |
| L3 本机 | 前缀、CDN、可选 bucket 覆盖 | 仓库根 `.env` |
| L3 VPS | 无 | compose 仅 `TZ`；现网 behind-gateway 发布宿主 `8080` → 容器 80，TLS 由 xiaolin-gateway 终结（`direct-tls` 80/443 仅回退） |
| L3 备份 | 本机 `.env` 快照（可选，尚未建立） | `~/.config/xiaolinstar/xiaolin-life/local.env` |
| L2 备份 | GitHub 清单 | `~/.config/xiaolinstar/xiaolin-life/github/{variables,secrets}.env` |

**VPS 上不应存在 `.env`**（已确认无文件即达标）。COS 凭证仅本机 `~/.cos.yaml`。

**不要**把 `COS_SECRET_ID` / `COS_SECRET_KEY` 写进 `.env` 或 commit。

## 健康检查（/healthz）

容器 nginx 提供 **`GET /healthz` → 204**（见 `volumes/website/default.conf`）。

- 容器内部：`http://127.0.0.1:8080/healthz`（CD 与 docker healthcheck 使用）
- 外部 HTTPS：`https://www.xiaolin.fun/healthz`

外部每 15 分钟探测由 [`.github/workflows/uptime.yml`](../..//.github/workflows/uptime.yml) 负责（监控 `xiaolin.fun` + `www.xiaolin.fun` 两个端点，含 7 天证书过期预警）。规范：[healthz-probe-standard.md](https://github.com/xiaolinstar/xiaolin-gateway/blob/main/docs/healthz-probe-standard.md)。

## 脚本加载顺序

`scripts/lib/cos-config.sh`：

1. `source` 仓库 `.env`（若有）
2. 读取 `~/.cos.yaml` 补全 bucket / endpoint
3. 默认 `COS_PREFIX=life`

验证：

```bash
set -a && source .env && set +a
./scripts/cos-check.sh
pnpm run media:cdn-check   # 若已配置
```

## 键名校验

```bash
~/AgentProjects/dev-standards/scripts/sync.sh env check --project .
~/AgentProjects/dev-standards/scripts/sync.sh env check \
  --project . --local --env local --strict
```

## 备份示例

```bash
cp .env ~/.config/xiaolinstar/xiaolin-life/local.env
chmod 600 ~/.config/xiaolinstar/xiaolin-life/local.env
# COS 凭证仍在 ~/.cos.yaml，需单独备份 coscli 配置
```

## GitHub L2 同步（party-helper 模式）

与 **party-helper** 相比，life 的 L2 **更简单**：只有 3 个仓库级 SSH Secrets，无 GitHub Environment、无邮件 Secrets、无 workflow 消费的 Variables。详见 `docs/env/github-environments.example.env`。

仓库内 `docs/env/github-production.env` **只含占位符**（ADR-0012「L0 模板不含真值」）。**复制后必须先填入真值再 sync**——`sync:github-env` 不校验占位符，会把 `<121_PUBLIC_IP>` 之类原样写入 GitHub Secrets，直接打断 CD。

```bash
mkdir -p ~/.config/xiaolinstar/xiaolin-life/github
cp docs/env/github-production.env ~/.config/xiaolinstar/xiaolin-life/github/secrets.env
: > ~/.config/xiaolinstar/xiaolin-life/github/variables.env  # 本项目无 Variables，留空即可
chmod 600 ~/.config/xiaolinstar/xiaolin-life/github/*.env
# 编辑 secrets.env，填入 SERVER_HOST / SERVER_USER / SERVER_PASSWORD 真值
pnpm sync:github-env -- --dry-run
pnpm sync:github-env
```

旧单文件路径 `~/.config/xiaolinstar/xiaolin-life/github-production.env` 仍被 sync 识别，但加载顺序里它**覆盖** `github/secrets.env`；两者不要同时维护。

## Agent 禁区

禁止 Agent 修改 `.env`、`~/.cos.yaml` 与 `~/.config/xiaolinstar/**`。

注册表：[env-registry.yaml](https://github.com/xiaolinstar/dev-standards/blob/main/playbook/env-registry.yaml) §xiaolin-life。  
L2 标准：[ADR-0009](https://github.com/xiaolinstar/dev-standards/blob/main/playbook/adr/0009-l2-github-env-by-category.md)（category: **content**）。

更多媒体流程见 [docs/MEDIA-NAMESPACE.md](../MEDIA-NAMESPACE.md)。
