/**
 * 内置模拟数据 — 2026-06-08 今日异动
 */
export function getMockData() {
  return {
    date: '2026-06-08',
    marketSummary: '三大指数震荡上行，沪指涨0.68%，深成指涨1.12%，创业板指涨1.85%。两市成交额11200亿，放量明显。',
    hotSectors: [
      { name: '半导体', change: '+3.2%', reason: 'AI芯片需求爆发，龙头中芯国际涨超7%' },
      { name: '新能源汽车', change: '+2.8%', reason: '5月销量数据超预期，比亚迪创历史新高' },
      { name: 'AI应用', change: '+4.5%', reason: 'Kimi月活破亿，AI+概念全面爆发' },
      { name: '消费电子', change: '-1.5%', reason: '苹果WWDC不及预期，果链承压' },
      { name: '房地产', change: '-0.8%', reason: '政策利好兑现，板块获利回吐' },
    ],
    hotStocks: [
      { ticker: '688981', name: '中芯国际', change: '+7.2%', reason: 'AI芯片订单暴增，机构上调目标价' },
      { ticker: '002594', name: '比亚迪', change: '+5.6%', reason: '5月新能源车销量33万辆，同比+38%' },
      { ticker: '300750', name: '宁德时代', change: '+3.8%', reason: '神行电池装机量超预期' },
      { ticker: '688111', name: '金山办公', change: '+8.2%', reason: 'WPS AI商业化落地加速' },
      { ticker: '600519', name: '贵州茅台', change: '-1.2%', reason: '批价短期波动，不影响基本面' },
    ],
    moneyFlow: {
      topInflow: ['半导体(85亿)', 'AI应用(62亿)', '新能源车(48亿)'],
      topOutflow: ['房地产(-25亿)', '银行(-18亿)', '消费(-12亿)'],
    },
    usMarket: {
      summary: '美股三大指数涨跌不一，纳指涨0.9%创新高，标普500涨0.3%，道指跌0.1%。',
      hotStocks: [
        { ticker: 'NVDA', name: 'NVIDIA', change: '+4.1%', reason: 'GB200出货量指引上调' },
        { ticker: 'TSLA', name: '特斯拉', change: '+2.3%', reason: 'FSD在中国获批测试' },
        { ticker: 'AAPL', name: '苹果', change: '-1.5%', reason: 'WWDC新品不及预期' },
        { ticker: 'SMCI', name: '超微电脑', change: '+6.8%', reason: 'AI服务器订单超预期' },
      ],
    },
  };
}
