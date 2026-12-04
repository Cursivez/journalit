# **[1.12.1] - 2026/12/04**

Mistakes now include missed trades and daily review entries, and Trade Import fixes cover MetaTrader 5, TradingView and futures tick values.

### **Missed Trades + Mistakes**

- **Mistakes and Home:** Mistake counts include missed trades and daily review entries, without changing P&L or the share of trades with no mistakes.
- **Daily reviews:** A mistake logged only in your daily review counts once per trading day. It isn't counted again if a taken or missed trade that day already has it.
- **Demon Tracker:** Weekly, monthly, quarterly and yearly reviews count mistakes from missed trades by default, without changing trade totals or performance stats.
- **MCP:** Connected AI apps can see separate counts for missed-trade and daily review mistakes in Mistakes and the pre-market brief.

### **Trade Sync + Import**

- **MetaTrader 5:** Import account history reports saved as CSV from Excel.
- **TradingView Paper Trading:** If you upload Orders or Balance History, Trade Import tells you to export Order History instead.
- **Futures:** New imports keep their tick values, and existing imported futures trades can appear in the MFE vs P&L and MAE vs P&L charts in ticks without re-importing.
- **Rithmic:** The market-close sync now runs at 5 pm Chicago time, after the daily break, to avoid login timeouts during the break.
- **Free plan:** Connections shows when your free first import is still available.

### **More Fixes**

- Weekly Review Context now links to the right monthly review when a week spans two months.
- What's New no longer pops up for every patch. If you skip 1.12.0 and jump to 1.12.1, you'll still see the 1.12 highlights.
