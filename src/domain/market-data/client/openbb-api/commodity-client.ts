/**
 * OpenBB Commodity REST API Client
 *
 * Wraps the OpenBB sidecar API (default: http://localhost:6900).
 * Every method maps 1:1 to an OpenBB commodity endpoint.
 */

import { OpenBBBaseClient } from './base-client'
import type { CommoditySpotPriceData } from '@traderalice/opentypebb'

export class OpenBBCommodityClient extends OpenBBBaseClient {
  constructor(baseUrl: string, defaultProvider?: string, providerKeys?: Record<string, string | undefined>) {
    super(baseUrl, 'commodity', defaultProvider, providerKeys)
  }

  // ==================== Price ====================

  async getSpotPrices(params: Record<string, unknown>) {
    return this.request<CommoditySpotPriceData>('/price/spot', params)
  }

  // ==================== PSD ====================

  async getPsdData(params: Record<string, unknown>) {
    return this.request('/psd_data', params)
  }

  // ==================== EIA ====================

  async getPetroleumStatus(params: Record<string, unknown>) {
    return this.request('/petroleum_status_report', params)
  }

  async getEnergyOutlook(params: Record<string, unknown>) {
    return this.request('/short_term_energy_outlook', params)
  }

  // ==================== Reports ====================

  async getPsdReport(params: Record<string, unknown>) {
    return this.request('/psd_report', params)
  }

  async getWeatherBulletins(params: Record<string, unknown> = {}) {
    return this.request('/weather_bulletins', params)
  }
}
