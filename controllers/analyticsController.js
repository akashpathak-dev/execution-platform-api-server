// Analytics Controller - Handles analytics and table schema endpoints

const getHoldingBookColumns = (req, res) => {
  res.json([
    { key: "broker_client_code", label: "Broker Code", sortable: true },
    {
      key: "exchange_trading_symbol",
      label: "Trading Symbol",
      sortable: true,
    },
    { key: "eq_isin", label: "ISIN", sortable: true },
    { key: "total_quantity", label: "Total Qty", sortable: true },
    { key: "t1_quantity", label: "T1 Qty", sortable: true },
    {
      key: "collateral_quantity",
      label: "Collateral QTY",
      sortable: true,
    },
    { key: "buy_price", label: "Buy Price", sortable: true },
    { key: "buy_value", label: "Buy Value", sortable: true },
    { key: "last_price", label: "Search LTP", sortable: true },
    { key: "current_value", label: "Current Value", sortable: true },
    { key: "pnl", label: "Profit Value", sortable: true },
    { key: "pnl_pct", label: "Profit %", sortable: true },
    { key: "haircut", label: "Haircut", sortable: true },
  ]);
};

const getPositionBookColumns = (req, res) => {
  res.json([
    { key: "broker_client_code", label: "Broker Code", sortable: true },
    { key: "exchange", label: "Exchange", sortable: true },
    {
      key: "exchange_trading_symbol",
      label: "Trading Symbol",
      sortable: true,
    },
    { key: "product_type", label: "Product Type", sortable: true },
    { key: "buy_quantity", label: "Buy Qty", sortable: true },
    { key: "buy_price", label: "Buy Price", sortable: true },
    { key: "buy_value", label: "Buy Value", sortable: true },
    { key: "sell_quantity", label: "Sell Qty", sortable: true },
    { key: "sell_price", label: "Sell Price", sortable: true },
    { key: "sell_value", label: "Sell Value", sortable: true },
    { key: "net_quantity", label: "Net Qty", sortable: true },
    { key: "net_value", label: "Net Value", sortable: true },
    { key: "last_price", label: "Last Price", sortable: true },
    { key: "pnl", label: "PnL", sortable: true },
    { key: "lot_size", label: "Lot Size", sortable: true },
  ]);
};

const getTradeBookColumns = (req, res) => {
  res.json([
    { key: "broker_client_code", label: "Client Code", sortable: true },
    {
      key: "exchange_trading_symbol",
      label: "Trading Symbol",
      sortable: true,
    },
    { key: "exchange", label: "Exchange", sortable: true },
    { key: "transaction_type", label: "Transaction", sortable: true },
    { key: "traded_quantity", label: "Traded Qty", sortable: true },
    {
      key: "average_traded_price",
      label: "Avg.Trade Price",
      sortable: true,
    },
    { key: "product_type", label: "Product", sortable: true },
    { key: "trade_timestamp", label: "Timestamp", sortable: true },
  ]);
};

const getOrderBookColumns = (req, res) => {
  res.json([
    { key: "broker_client_code", label: "Client Code", sortable: true },
    {
      key: "exchange_trading_symbol",
      label: "Trading Symbol",
      sortable: true,
    },
    { key: "exchange", label: "Exchange", sortable: true },
    { key: "transaction_type", label: "Transaction", sortable: true },
    { key: "order_type", label: "Order Type", sortable: true },
    { key: "order_price", label: "Order Price", sortable: true },
    { key: "trigger_price", label: "Trigger Price", sortable: true },
    { key: "order_quantity", label: "Order QTY", sortable: true },
    {
      key: "disclosed_quantity",
      label: "Disclosed QTY",
      sortable: true,
    },
    {
      key: "average_traded_price",
      label: "Avg. Trade Price",
      sortable: true,
    },
    { key: "traded_quantity", label: "Traded Qty", sortable: true },
    { key: "product_type", label: "Product", sortable: true },
    { key: "status", label: "Status", sortable: true },
    { key: "order_timestamp", label: "TimeStamp", sortable: true },
    { key: "broker_order_id", label: "Order ID", sortable: true },
    {
      key: "remark",
      label: "Remark",
      sortable: true,
      styles: { fontWeight: "600" },
    },
  ]);
};

module.exports = {
  getHoldingBookColumns,
  getPositionBookColumns,
  getTradeBookColumns,
  getOrderBookColumns,
};

