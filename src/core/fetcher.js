/**
 * MarketFetcher — 数据采集
 * 当前使用模拟数据，后续可对接雪球/东方财富 API
 */
import { getMockData } from '../utils/mock-data.js';

export class MarketFetcher {
  constructor() {
    this.mockData = getMockData();
  }

  async fetchAll() {
    return {
      aStock: this.mockData,
      usStock: this.mockData.usMarket,
    };
  }

  async fetchAStock() {
    const raw = this.mockData;
    return {
      date: raw.date,
      marketSummary: raw.marketSummary,
      hotSectors: raw.hotSectors,
      hotStocks: raw.hotStocks,
      moneyFlow: raw.moneyFlow,
    };
  }

  async fetchUSStock() {
    return this.mockData.usMarket;
  }
}
