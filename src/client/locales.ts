export const NS = 'connector.otelProm'

export const en = {
  title: 'Open observability · OTel / PromQL',
  loading: 'Loading',
  configured: 'Configured',
  unconfigured: 'Not configured',
  refresh: 'Refresh',
  refreshing: 'Refreshing…',
  vault: 'Vault KV v2',
  metrics: 'Metrics',
  logs: 'Logs',
  traces: 'Traces',
  alertmanager: 'Alertmanager',
  otlp: 'OTLP',
  dataway: 'DataWay',
  notConfigured: 'Not configured',
  tools: 'Tools',
  registeredTools: 'Registered observability tools',
  noTools: 'No tools registered',
  readFailed: 'Could not read status: {error}',
} as const

export const zh: Record<keyof typeof en, string> = {
  title: '开源可观测性 · OTel / PromQL', loading: '加载中', configured: '已配置',
  unconfigured: '未配置', refresh: '刷新', refreshing: '刷新中…', vault: 'Vault KV v2',
  metrics: '指标', logs: '日志', traces: '链路', alertmanager: '告警管理器', otlp: 'OTLP',
  dataway: 'DataWay', notConfigured: '未配置', tools: '工具',
  registeredTools: '已注册的可观测性工具', noTools: '未注册工具', readFailed: '状态读取失败：{error}',
}

export type OtelPromLocaleKey = keyof typeof en
