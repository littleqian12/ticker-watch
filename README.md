# Ticker Watch

> A股/港美股 AI 异动摘要工具 · 定时抓取 + LLM 生成每日异动摘要

## 功能

- 📊 **大盘概况** — 三大指数涨跌、成交额
- 🔥 **板块异动** — 热门板块涨幅及异动原因
- ⭐ **个股异动** — 重点关注个股涨跌幅及催化剂
- 💰 **资金流向** — 板块资金流入/流出排名
- 🇺🇸 **美股市场** — 纳指/标普/道指及热门中概/科技股

## 使用方式

```bash
# 完整版 Markdown 摘要
node bin/tw.js today

# 简短版（适合飞书/微信推送）
node bin/tw.js brief

# 板块异动一览
node bin/tw.js sector

# 深度分析报告
node bin/tw.js detailed

# 查看帮助
node bin/tw.js help
```

## 目录结构

```
ticker-watch/
├── bin/tw.js                → CLI 入口
├── src/
│   ├── core/fetcher.js      → 数据采集（模拟/可对接实盘API）
│   ├── core/summarizer.js   → 摘要生成（内置模板）
│   ├── core/reporter.js     → 报告格式化
│   └── utils/mock-data.js   → 模拟数据
├── package.json
├── README.md
└── LICENSE
```

## 后续规划

- [ ] 对接雪球/东方财富实时数据
- [ ] 接入 LLM API 生成更智能的分析
- [ ] 定时任务（cron）自动推送
- [ ] 飞书机器人集成
- [ ] 历史数据存储与回顾

## License

MIT
