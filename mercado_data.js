// Mercado Libre CBT 全球销售后台 · 当月累计 + 当日数据（自动抓取 · 紫鸟 ZClaw 通道，每3小时）
// 更新时间：2026-12-06T03:34:25.757+08:00（北京时间）
// 数据来源：https://global-selling.mercadolibre.com/metrics
// month: 当月1日至抓取时（按墨西哥时间 UTC-6）；today: 墨西哥当天（美客多 Today 预设）
// stale: true 表示该店本班次抓取失败，展示的是最近一次成功抓取的数值
// 金额单位 USD

window.MERCADO_DATA = {
  demo: false,
  updatedAt: "2026-12-06T03:34:25.757+08:00",
  stores: [
      {
          "id": "inn",
          "name": "半导体店(Inn)",
          "emoji": "🟡",
          "storeId": "27846392284118",
          "month": {
              "label": "2026-12",
              "sales": 236,
              "orders": 3
          },
          "today": {
              "label": "2026-12-05",
              "sales": 119,
              "orders": 1
          }
      },
      {
          "id": "beauty",
          "name": "美妆店",
          "emoji": "💄",
          "storeId": "27845287373055",
          "month": {
              "label": "2026-12",
              "sales": 363,
              "orders": 7
          },
          "today": {
              "label": "2026-12-05",
              "sales": 43,
              "orders": 1
          }
      }
  ],
};
