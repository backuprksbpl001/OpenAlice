/**
 * OpenBB REST API Base Client
 *
 * Shared HTTP request logic for all domain-specific OpenBB API clients
 * (equity, crypto, currency, economy, commodity). Each subclass provides
 * only the routePrefix (e.g. 'equity') and its domain methods — the
 * fetch/envelope/error plumbing lives here once.
 *
 * Analogous to the SDK layer's SDKBaseClient (typebb/base-client.ts),
 * which does the same dedup for the in-process executor path.
 */

import { buildCredentialsHeader } from '../../credential-map'

export class OpenBBBaseClient {
  protected baseUrl: string
  protected defaultProvider: string | undefined
  protected credentialsHeader: string | undefined

  constructor(
    baseUrl: string,
    protected routePrefix: string,
    defaultProvider?: string,
    providerKeys?: Record<string, string | undefined>,
  ) {
    this.baseUrl = baseUrl.replace(/\/$/, '')
    this.defaultProvider = defaultProvider
    this.credentialsHeader = buildCredentialsHeader(providerKeys)
  }

  protected async request<T = Record<string, unknown>>(
    path: string,
    params: Record<string, unknown>,
  ): Promise<T[]> {
    const query = new URLSearchParams()

    if (this.defaultProvider && !params.provider) {
      query.set('provider', this.defaultProvider)
    }

    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== null) {
        query.set(key, String(value))
      }
    }

    const url = `${this.baseUrl}/api/v1/${this.routePrefix}${path}?${query.toString()}`

    const headers: Record<string, string> = {}
    if (this.credentialsHeader) {
      headers['X-OpenBB-Credentials'] = this.credentialsHeader
    }

    const res = await fetch(url, {
      signal: AbortSignal.timeout(30_000),
      headers,
    })

    if (!res.ok) {
      const body = await res.text().catch(() => '')
      throw new Error(`OpenBB API error ${res.status} on ${path}: ${body.slice(0, 200)}`)
    }

    if (res.status === 204) return []

    const envelope = (await res.json()) as { results?: T[] }
    return envelope.results ?? []
  }
}
