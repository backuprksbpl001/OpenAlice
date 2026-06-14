/**
 * OpenBB Crypto REST API Client
 *
 * Wraps the OpenBB sidecar API (default: http://localhost:6900).
 * Every method maps 1:1 to an OpenBB crypto endpoint.
 */

import { OpenBBBaseClient } from './base-client'
import type { CryptoHistoricalData, CryptoSearchData } from '@traderalice/opentypebb'

export class OpenBBCryptoClient extends OpenBBBaseClient {
  constructor(baseUrl: string, defaultProvider?: string, providerKeys?: Record<string, string | undefined>) {
    super(baseUrl, 'crypto', defaultProvider, providerKeys)
  }

  // ==================== Price ====================

  async getHistorical(params: Record<string, unknown>) {
    return this.request<CryptoHistoricalData>('/price/historical', params)
  }

  // ==================== Search ====================

  async search(params: Record<string, unknown>) {
    return this.request<CryptoSearchData>('/search', params)
  }
}
