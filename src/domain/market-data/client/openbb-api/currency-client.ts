/**
 * OpenBB Currency REST API Client
 *
 * Wraps the OpenBB sidecar API (default: http://localhost:6900).
 * Every method maps 1:1 to an OpenBB currency endpoint.
 */

import { OpenBBBaseClient } from './base-client'
import type { CurrencyHistoricalData, CurrencySnapshotsData } from '@traderalice/opentypebb'

export class OpenBBCurrencyClient extends OpenBBBaseClient {
  constructor(baseUrl: string, defaultProvider?: string, providerKeys?: Record<string, string | undefined>) {
    super(baseUrl, 'currency', defaultProvider, providerKeys)
  }

  // ==================== Price ====================

  async getHistorical(params: Record<string, unknown>) {
    return this.request<CurrencyHistoricalData>('/price/historical', params)
  }

  // ==================== Search ====================

  async search(params: Record<string, unknown>) {
    return this.request('/search', params)
  }

  // ==================== Reference Rates ====================

  async getReferenceRates(params: Record<string, unknown>) {
    return this.request('/reference_rates', params)
  }

  // ==================== Snapshots ====================

  async getSnapshots(params: Record<string, unknown>) {
    return this.request<CurrencySnapshotsData>('/snapshots', params)
  }
}
