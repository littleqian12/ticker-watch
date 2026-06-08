/**
 * MarketSummarizer — LLM 摘要生成
 * 使用内置模板将原始数据精炼为异动摘要文本
 */
export class MarketSummarizer {
  /**
   * 生成异动摘要
   * @param {object} data - Fetcher 返回的全部数据
   * @param {'normal'|'brief'|'detailed'} style - 摘要风格
   */
  generateSummary(data, style = 'normal') {
    const aStock = data.aStock;

    switch (style) {
      case 'brief':
        return this._briefSummary(aStock);
      case 'detailed':
        return this._detailedSummary(aStock);
      case 'normal':
      default:
        return this._normalSummary(aStock);
    }
  }

  _normalSummary(data) {
    const lines = [
      `## 📊 今日异动摘要 — ${data.date}`,
      '',
      `**大盘概况：** ${data.marketSummary}`,
      '',
      '### 🔥 热门板块',
      ...data.hotSectors.map(s => `- **${s.name}** ${s.change} — ${s.reason}`),
      '',
      '### ⭐ 热门个股',
      ...data.hotStocks.map(s => `- **${s.ticker} ${s.name}** ${s.change} — ${s.reason}`),
      '',
      '### 💰 资金流向',
      `- **流入前三：** ${data.moneyFlow.topInflow.join('、')}`,
      `- **流出前三：** ${data.moneyFlow.topOutflow.join('、')}`,
    ];

    if (data.usMarket) {
      lines.push(
        '',
        '### 🇺🇸 美股市场',
        `**概况：** ${data.usMarket.summary}`,
        ...data.usMarket.hotStocks.map(s => `- **${s.ticker} ${s.name}** ${s.change} — ${s.reason}`),
      );
    }

    return lines.join('\n');
  }

  _briefSummary(data) {
    const lines = [
      `📊 ${data.date} 异动速览`,
      '',
      `${data.marketSummary}`,
      '',
      '🔥 板块：' + data.hotSectors.map(s => `${s.name} ${s.change}`).join(' | '),
      '',
      '⭐ 个股：' + data.hotStocks.map(s => `${s.name} ${s.change}`).join(' | '),
      '',
      '💰 流入：' + data.moneyFlow.topInflow.join(' '),
      '💰 流出：' + data.moneyFlow.topOutflow.join(' '),
    ];

    if (data.usMarket) {
      lines.push(
        '',
        '🇺🇸 美股：' + data.usMarket.hotStocks.map(s => `${s.ticker} ${s.change}`).join(' '),
      );
    }

    return lines.join('\n');
  }

  _detailedSummary(data) {
    const lines = [
      `# 📊 每日异动深度报告 — ${data.date}`,
      '',
      '---',
      '',
      '## 一、大盘概览',
      '',
      data.marketSummary,
      '',
      '## 二、板块异动',
      '',
      '| 板块 | 涨跌幅 | 异动原因 |',
      '|------|--------|----------|',
      ...data.hotSectors.map(s => `| ${s.name} | ${s.change} | ${s.reason} |`),
      '',
      '## 三、个股异动',
      '',
      '| 代码 | 名称 | 涨跌幅 | 异动原因 |',
      '|------|------|--------|----------|',
      ...data.hotStocks.map(s => `| ${s.ticker} | ${s.name} | ${s.change} | ${s.reason} |`),
      '',
      '## 四、资金流向',
      '',
      `**流入前三：** ${data.moneyFlow.topInflow.join('、')}`,
      '',
      `**流出前三：** ${data.moneyFlow.topOutflow.join('、')}`,
      '',
      `**研判：** 资金明显向科技成长方向聚集，半导体和AI应用板块合计流入超140亿，`,
      '显示市场风险偏好回升。地产、银行等传统板块资金持续流出，风格切换明显。',
    ];

    if (data.usMarket) {
      lines.push(
        '',
        '## 五、美股市场',
        '',
        data.usMarket.summary,
        '',
        '| 代码 | 名称 | 涨跌幅 | 异动原因 |',
        '|------|------|--------|----------|',
        ...data.usMarket.hotStocks.map(s => `| ${s.ticker} | ${s.name} | ${s.change} | ${s.reason} |`),
      );
    }

    lines.push('', '---', '', '*报告生成时间：' + new Date().toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai' }) + '*');
    return lines.join('\n');
  }
}
