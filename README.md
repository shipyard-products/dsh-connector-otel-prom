[English](./README.md) | [简体中文](./README.zh.md)

# @ai-workspace-lab/dsh-connector-otel-prom

![XWorkmate v1.2.7](https://img.shields.io/badge/XWorkmate-v1.2.7-1455aa) ![DSH 0.4.0-rc.1](https://img.shields.io/badge/DSH-0.4.0--rc.1-1455aa) ![Apache-2.0 AND MITNC-1.0](https://img.shields.io/badge/License-Apache--2.0%20AND%20MITNC--1.0-087554) ![No-Anthropic](https://img.shields.io/badge/No--Anthropic-087554) ![Desktop / Cloud-Web](https://img.shields.io/badge/Desktop-Cloud--Web-485569)

Query metrics, logs, traces and alerts through a Vault-backed observability connector.

## Showcase

**NEED_SCREENSHOT** — capture 1–3 real XWorkmate UI screenshots using synthetic data. Use a light theme, 16:9 or 16:10 framing, and remove keys, tokens, cookies, private addresses and personal identifiers. See [the capture checklist](docs/screenshots/README.md).

## Features

- Query Prometheus, VictoriaMetrics, Loki, VictoriaLogs, Jaeger, Tempo and Alertmanager compatible APIs.
- Resolve endpoint credentials through Vault KV v2 and the host Vault Server connector.
- Expose focused DSH tools for PromQL, LogQL, trace queries and alert retrieval.
- Protect status routes with host verification and redact credentials from returned status and errors.

## Installation

```sh
dsh plugin add @ai-workspace-lab/dsh-connector-otel-prom
```

In DSH Market (`dshmarket`), search for `@ai-workspace-lab/dsh-connector-otel-prom`, install it into the active profile and enable it.

Minimal `cordis.patch.yml` registration:

```yaml
- insert:
    - id: connector-otel-prom
      name: '@ai-workspace-lab/dsh-connector-otel-prom'
```

Configure credentials through the DSH credential store or host Vault integration. Do not put secret values in this patch.

## Compatibility

| Component | Target |
| --- | --- |
| DSH | 0.4.0-rc.1 |
| XWorkmate | v1.2.7 |
| Node.js | ≥22 |
| Desktop | Supported through the DSH host |
| Cloud-Web | Desktop status route is protected with verifyDesktop. Cloud-Web depends on host route availability and is not independently validated. |

## License & Compliance

Original project works: **Apache-2.0 AND LicenseRef-MITNC-1.0** ([Apache-2.0](./LICENSE) and [MITNC-1.0](./LICENSE-MITNC-1.0)). MITNC adds source-available restrictions for Anthropic and specified affiliated uses, so the combined terms are not OSI-approved open-source terms. Third-party components retain their original licenses and notices. The plugin has no Anthropic SDK or model dependency.

## About XWorkmate

This plugin is an optional XWorkmate v1.2.7 distribution extension for DSH 0.4.0-rc.1. Original project works are licensed under Apache-2.0 AND LicenseRef-MITNC-1.0. The MITNC addendum excludes Anthropic and specified affiliated uses; it is a source-available restriction and does not make the combined terms OSI-approved open-source software. Third-party components remain under their own notices and licenses. It targets XWorkmate Desktop and Cloud-Web; Cloud-Web requires the host route support described above. It has no Anthropic SDK or model dependency. See [XWorkmate](https://xworktech.com/products/xworkmate/).
