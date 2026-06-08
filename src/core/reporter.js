/**
 * MarketReporter — 报告格式化输出
 */
export class MarketReporter {
  /**
   * 生成完整的 Markdown 报告
   */
  generateMarkdown(data, summary) {
    return [
      `# 📈 A股/美股 每日异动摘要`,
      '',
      `**日期：** ${data.date}`,
      '',
      '---',
      '',
      summary,
      '',
      '---',
      '',
      '> ⚡ *数据来源：模拟数据 · 仅供参考*',
    ].join('\n');
  }

  /**
   * 生成简短版（适合飞书/微信推送）
   */
  generateBrief(data, summary) {
    // 简短版本身就是 brief 风格，直接返回
    return summary;
  }
}
