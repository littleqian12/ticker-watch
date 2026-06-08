#!/usr/bin/env node

/**
 * tw — Ticker Watch CLI
 * 每日异动摘要工具
 *
 * Usage:
 *   tw today        查看今日异动摘要（完整版）
 *   tw brief        查看今日异动摘要（简短版）
 *   tw sector       查看板块异动
 *   tw detailed     查看深度报告
 */

import { MarketFetcher } from '../src/core/fetcher.js';
import { MarketSummarizer } from '../src/core/summarizer.js';
import { MarketReporter } from '../src/core/reporter.js';

const command = process.argv[2] || 'help';

async function main() {
  const fetcher = new MarketFetcher();
  const summarizer = new MarketSummarizer();
  const reporter = new MarketReporter();

  const data = await fetcher.fetchAll();

  switch (command) {
    case 'today': {
      const summary = summarizer.generateSummary(data, 'normal');
      console.log(reporter.generateMarkdown(data.aStock, summary));
      break;
    }
    case 'brief': {
      const summary = summarizer.generateSummary(data, 'brief');
      console.log(reporter.generateBrief(data.aStock, summary));
      break;
    }
    case 'sector': {
      console.log(`## 📊 板块异动 — ${data.aStock.date}`);
      console.log('');
      const maxNameLen = Math.max(...data.aStock.hotSectors.map(s => s.name.length));
      for (const s of data.aStock.hotSectors) {
        const padded = s.name.padEnd(maxNameLen);
        console.log(`  ${padded}  ${s.change.padStart(5)}  ${s.reason}`);
      }
      break;
    }
    case 'detailed': {
      const summary = summarizer.generateSummary(data, 'detailed');
      console.log(reporter.generateMarkdown(data.aStock, summary));
      break;
    }
    case 'help':
    default:
      console.log(`
Ticker Watch — 每日异动摘要

用法:
  tw today      完整版摘要（Markdown）
  tw brief      简短版摘要（适合推送）
  tw sector     板块异动一览
  tw detailed   深度分析报告
  tw help       显示此帮助
      `.trim());
      break;
  }
}

main().catch(err => {
  console.error('Error:', err.message);
  process.exit(1);
});
