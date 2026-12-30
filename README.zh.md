[English](./README.md) | [简体中文](./README.zh.md)

# @ai-workspace-lab/dsh-connector-otel-prom

![XWorkmate v1.2.7](https://img.shields.io/badge/XWorkmate-v1.2.7-1455aa) ![DSH 0.4.0-rc.1](https://img.shields.io/badge/DSH-0.4.0--rc.1-1455aa) ![Apache-2.0 AND MITNC-1.0](https://img.shields.io/badge/License-Apache--2.0%20AND%20MITNC--1.0-087554) ![No-Anthropic](https://img.shields.io/badge/No--Anthropic-087554) ![Desktop / Cloud-Web](https://img.shields.io/badge/Desktop-Cloud--Web-485569)

Query metrics, logs, traces and alerts through a Vault-backed observability connector.

## 插件展示

![OpenTelemetry 与 Prometheus 端点](./docs/screenshots/overview.png)

XWorkmate.app 内置运行时 · Cloud-Web · 隔离演示环境，状态来自模拟数据。

## 插件特性

- Query Prometheus, VictoriaMetrics, Loki, VictoriaLogs, Jaeger, Tempo and Alertmanager compatible APIs.
- Resolve endpoint credentials through Vault KV v2 and the host Vault Server connector.
- Expose focused DSH tools for PromQL, LogQL, trace queries and alert retrieval.
- Protect status routes with host verification and redact credentials from returned status and errors.

## 安装与启用

```sh
dsh plugin add @ai-workspace-lab/dsh-connector-otel-prom
```

在 DSH Market（`dshmarket`）搜索 `@ai-workspace-lab/dsh-connector-otel-prom`，安装到当前配置并启用。

最小 `cordis.patch.yml` 注册示例：

```yaml
- insert:
    - id: connector-otel-prom
      name: '@ai-workspace-lab/dsh-connector-otel-prom'
```

通过 DSH 凭据库或宿主 Vault 集成配置凭据，不要在补丁文件中填写秘密值。

## 兼容性

| 组件 | 目标 |
| --- | --- |
| DSH | 0.4.0-rc.1 |
| XWorkmate | v1.2.7 |
| Node.js | ≥22 |
| Desktop | 通过 DSH 宿主支持 |
| Cloud-Web | Desktop status route is protected with verifyDesktop. Cloud-Web depends on host route availability and is not independently validated. |

## 协议与合规

项目原创作品许可为 **Apache-2.0 AND LicenseRef-MITNC-1.0**（[Apache-2.0](./LICENSE) 与 [MITNC-1.0](./LICENSE-MITNC-1.0)）。MITNC 对 Anthropic 及其定义的关联用途增加来源可见限制，因此组合条款不属于 OSI 认可的开源许可。第三方组件继续适用其原始许可和声明。本插件不依赖 Anthropic SDK 或模型。

## 关于 XWorkmate


Powered by [XWork Technologies 官网](https://xworktech.com/)

本插件是面向 DSH 0.4.0-rc.1 的可选 XWorkmate v1.2.7 扩展。本项目原创作品采用 Apache-2.0 AND LicenseRef-MITNC-1.0；MITNC 附加条款限制 Anthropic 及其定义的关联用途，因此组合许可属于带来源可见限制的许可，不应描述为 OSI 认可的开源许可。第三方组件继续适用各自的许可与声明。插件面向 XWorkmate Desktop 与 Cloud-Web；Cloud-Web 需要具备上文所述的宿主路由支持。本插件不依赖 Anthropic SDK 或模型。参见 [XWorkmate 官网](https://xworktech.com/products/xworkmate/)。
