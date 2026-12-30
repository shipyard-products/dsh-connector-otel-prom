import { useCallback, useEffect, useState, type ReactElement } from 'react'
import type { OtelPromConnectorStatus } from '../types.js'
import { en, zh, type OtelPromLocaleKey } from './locales.js'

export const OTEL_PROM_PLUGIN_ID = '@ai-workspace-lab/dsh-connector-otel-prom'
export const OTEL_PROM_STATUS_ENDPOINT = '/plugins/connector-otel-prom/status'

export interface OtelPromStatusCardProps {
  readonly initialStatus?: OtelPromConnectorStatus | null | undefined
  readonly fetchFn?: typeof fetch | undefined
  readonly t?: (key: OtelPromLocaleKey, values?: Record<string, string | number>) => string
}

const defaultT = (key: OtelPromLocaleKey, values?: Record<string, string | number>) => {
  let value: string = zh[key] ?? en[key]
  for (const [name, replacement] of Object.entries(values ?? {})) value = value.replaceAll(`{${name}}`, String(replacement))
  return value
}

const DEFAULT_ENDPOINTS = [
  { key: 'metricsHost', label: 'metrics' },
  { key: 'logsHost', label: 'logs' },
  { key: 'tracesHost', label: 'traces' },
  { key: 'alertmanagerHost', label: 'alertmanager' },
] as const

const EXTRA_ENDPOINTS = [
  { key: 'otlpHost', label: 'otlp' },
  { key: 'datawayHost', label: 'dataway' },
] as const

export function OtelPromStatusCard({
  initialStatus = null,
  fetchFn,
  t = defaultT,
}: OtelPromStatusCardProps): ReactElement {
  const [status, setStatus] = useState<OtelPromConnectorStatus | null>(initialStatus)
  const [loading, setLoading] = useState<boolean>(initialStatus === null)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    const caller = fetchFn ?? (typeof fetch === 'function' ? fetch : undefined)
    if (!caller) {
      setLoading(false)
      return
    }
    setLoading(true)
    setError(null)
    try {
      const response = await caller(OTEL_PROM_STATUS_ENDPOINT, {
        method: 'GET',
        credentials: 'same-origin',
        headers: { accept: 'application/json' },
      })
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }
      const payload = (await response.json()) as OtelPromConnectorStatus
      setStatus(payload)
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setLoading(false)
    }
  }, [fetchFn])

  useEffect(() => {
    if (initialStatus !== null) return
    void refresh()
  }, [initialStatus, refresh])

  const configured = status?.configured === true
  const statusKind = status === null ? 'loading' : configured ? 'configured' : 'unconfigured'
  const statusLabel = status === null ? t('loading') : configured ? t('configured') : t('unconfigured')
  const tools = status?.tools ?? []

  return (
    <section
      className="otel-prom-card"
      data-plugin={OTEL_PROM_PLUGIN_ID}
      aria-label={t('title')}
    >
      <header className="otel-prom-card__header">
        <div className="otel-prom-card__title-group">
          <h3 className="otel-prom-card__title">{t('title')}</h3>
          <span className="otel-prom-card__pkg">{OTEL_PROM_PLUGIN_ID}</span>
        </div>

        <div className="otel-prom-card__actions">
          <span className="otel-prom-card__status-pill" data-status={statusKind}>
            <span className="otel-prom-card__dot" aria-hidden="true" />
            <span>{statusLabel}</span>
          </span>
          <button
            type="button"
            className="otel-prom-card__refresh"
            onClick={() => void refresh()}
            disabled={loading}
            aria-label={t(loading ? 'refreshing' : 'refresh')}
          >
            {t(loading ? 'refreshing' : 'refresh')}
          </button>
        </div>
      </header>

      <div className="otel-prom-card__vault-row">
          <span className="otel-prom-card__label">{t('vault')}</span>
        <code className="otel-prom-card__vault-path">
          {status?.vaultBindingPath ?? '—'}
        </code>
      </div>

      <div className="otel-prom-card__endpoints">
        {DEFAULT_ENDPOINTS.map(({ key, label }) => {
          const host = status?.endpoints?.[key] ?? null
          return (
            <div key={key} className="otel-prom-card__endpoint" data-endpoint={key}>
              <span className="otel-prom-card__label">{t(label)}</span>
              <span
                className="otel-prom-card__endpoint-host"
                data-empty={host ? 'false' : 'true'}
                title={host ?? undefined}
              >
                {host ?? t('notConfigured')}
              </span>
            </div>
          )
        })}
        {EXTRA_ENDPOINTS.map(({ key, label }) => {
          const host = status?.endpoints?.[key] ?? null
          if (!host) return null
          return (
            <div key={key} className="otel-prom-card__endpoint" data-endpoint={key}>
              <span className="otel-prom-card__label">{t(label)}</span>
              <span className="otel-prom-card__endpoint-host" data-empty="false" title={host}>
                {host}
              </span>
            </div>
          )
        })}
      </div>

      <div className="otel-prom-card__tools" aria-label={t('registeredTools')}>
        <span className="otel-prom-card__label">{t('tools')}</span>
        {tools.length > 0 ? (
          tools.map((toolName) => (
            <span key={toolName} className="otel-prom-card__tool-pill">
              {toolName}
            </span>
          ))
        ) : (
          <span className="otel-prom-card__endpoint-host" data-empty="true">
            {t('noTools')}
          </span>
        )}
      </div>

      {error ? (
        <div className="otel-prom-card__notice" data-kind="error" role="alert">
          {t('readFailed', { error })}
        </div>
      ) : status?.warning ? (
        <div className="otel-prom-card__notice" data-kind="warning">
          {status.warning}
        </div>
      ) : null}
    </section>
  )
}
