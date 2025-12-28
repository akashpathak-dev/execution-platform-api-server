// Broker Gateway Controller - Handles broker gateway related endpoints

// Static data for bulk orders
const bulkOrders = [
  {
    bulk_order_id: 122,
    broker_client_code: "K306",
    exchange: "NSE",
    exchange_trading_symbol: "RELIANCE",
    transaction_type: "BUY",
    order_type: "LIMIT",
    order_price: 13.0,
    trigger_price: 0.0,
    order_lot: 1,
    order_quantity: 1,
    disclosed_quantity: 1,
    product_type: "DELIVERY",
    lot_size: 1,
    validity: "DAY",
    strategy: "None",
  },
  {
    bulk_order_id: 123,
    broker_client_code: "K306",
    exchange: "NSE",
    exchange_trading_symbol: "YESBANK",
    transaction_type: "BUY",
    order_type: "LIMIT",
    order_price: 22.0,
    trigger_price: 0.0,
    order_lot: 1,
    order_quantity: 1,
    disclosed_quantity: 1,
    product_type: "DELIVERY",
    lot_size: 1,
    validity: "DAY",
    strategy: "None",
  },
  {
    bulk_order_id: 131,
    broker_client_code: "K306",
    exchange: "NSE",
    exchange_trading_symbol: "YESBANK",
    transaction_type: "BUY",
    order_type: "LIMIT",
    order_price: 22.0,
    trigger_price: 0.0,
    order_lot: 10,
    order_quantity: 10,
    disclosed_quantity: 10,
    product_type: "DELIVERY",
    lot_size: 1,
    validity: "DAY",
    strategy: "None",
  },
  {
    bulk_order_id: 133,
    broker_client_code: "K306",
    exchange: "NSE",
    exchange_trading_symbol: "YESBANK",
    transaction_type: "BUY",
    order_type: "LIMIT",
    order_price: 22.0,
    trigger_price: 0.0,
    order_lot: 10,
    order_quantity: 10,
    disclosed_quantity: 10,
    product_type: "DELIVERY",
    lot_size: 1,
    validity: "DAY",
    strategy: "None",
  },
  {
    bulk_order_id: 134,
    broker_client_code: "K306",
    exchange: "NSE",
    exchange_trading_symbol: "YESBANK",
    transaction_type: "BUY",
    order_type: "LIMIT",
    order_price: 22.0,
    trigger_price: 0.0,
    order_lot: 10,
    order_quantity: 10,
    disclosed_quantity: 10,
    product_type: "DELIVERY",
    lot_size: 1,
    validity: "DAY",
    strategy: "None",
  },
  {
    bulk_order_id: 135,
    broker_client_code: "K306",
    exchange: "NSE",
    exchange_trading_symbol: "YESBANK",
    transaction_type: "BUY",
    order_type: "LIMIT",
    order_price: 22.0,
    trigger_price: 0.0,
    order_lot: 10,
    order_quantity: 10,
    disclosed_quantity: 10,
    product_type: "DELIVERY",
    lot_size: 1,
    validity: "DAY",
    strategy: "None",
  },
  {
    bulk_order_id: 136,
    broker_client_code: "K306",
    exchange: "NSE",
    exchange_trading_symbol: "YESBANK",
    transaction_type: "BUY",
    order_type: "LIMIT",
    order_price: 22.0,
    trigger_price: 0.0,
    order_lot: 10,
    order_quantity: 10,
    disclosed_quantity: 10,
    product_type: "DELIVERY",
    lot_size: 1,
    validity: "DAY",
    strategy: "None",
  },
  {
    bulk_order_id: 137,
    broker_client_code: "K306",
    exchange: "NSE",
    exchange_trading_symbol: "YESBANK",
    transaction_type: "BUY",
    order_type: "LIMIT",
    order_price: 22.0,
    trigger_price: 0.0,
    order_lot: 10,
    order_quantity: 10,
    disclosed_quantity: 10,
    product_type: "DELIVERY",
    lot_size: 1,
    validity: "DAY",
    strategy: "None",
  },
  {
    bulk_order_id: 138,
    broker_client_code: "K306",
    exchange: "NSE",
    exchange_trading_symbol: "YESBANK",
    transaction_type: "BUY",
    order_type: "LIMIT",
    order_price: 22.0,
    trigger_price: 0.0,
    order_lot: 10,
    order_quantity: 10,
    disclosed_quantity: 10,
    product_type: "DELIVERY",
    lot_size: 1,
    validity: "DAY",
    strategy: "None",
  },
];

// Bulk Order Controllers
const handleBulkOrder = (req, res) => {
  const { action } = req.body;

  if (action === "get") {
    res.json({ bulk_orders: bulkOrders });
  } else if (action === "upload") {
    res.json({
      error_rows: [],
      message: "File uploaded successfully",
    });
  } else if (action === "place") {
    res.json({
      status: true,
      placement_response: [
        {
          bulk_order_id: 1,
          broker_client_code: "CLIENT001",
          status: "SUCCESS",
          broker_order_id: "ORD001",
          message: "Order placed successfully",
        },
      ],
    });
  } else {
    res.status(400).json({ detail: "Invalid action" });
  }
};

const downloadBulkOrderTemplate = (req, res) => {
  res.setHeader(
    "Content-Type",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  );
  res.setHeader(
    "Content-Disposition",
    'attachment; filename="bulk_order_sample.xlsx"'
  );
  res.send(Buffer.from("mock excel file content"));
};

const getBulkOrderColumns = (req, res) => {
  res.json([
    { key: "bulk_order_id", label: "Bulk Order ID", sortable: true },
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
    { key: "order_lot", label: "Order Lot", sortable: true },
    { key: "order_quantity", label: "Order Qty", sortable: true },
    { key: "disclosed_quantity", label: "Disclosed Qty", sortable: true },
    { key: "product_type", label: "Product", sortable: true },
    { key: "lot_size", label: "Lot Size", sortable: true },
    { key: "validity", label: "Validity", sortable: true },
    { key: "strategy", label: "Strategy", sortable: true },
  ]);
};

const initiateOrder = (req, res) => {
  res.json({
    status: true,
    placement_response: [
      {
        broker_client_code: "CLIENT001",
        trading_symbol: "RELIANCE",
        status: "SUCCESS",
        broker_order_id: "ORD001",
        message: "Order initiated successfully",
      },
    ],
  });
};

const modifyOrder = (req, res) => {
  const { action } = req.body;

  if (action === "modify") {
    res.json({
      status: true,
      modification_response: [
        {
          broker_order_id: "ORD001",
          broker_client_code: "CLIENT001",
          status: "SUCCESS",
          message: "Order modified successfully",
        },
      ],
    });
  } else if (action === "cancel") {
    res.json({
      status: true,
      cancellation_response: [
        {
          broker_order_id: "ORD001",
          broker_client_code: "CLIENT001",
          status: "SUCCESS",
          message: "Order cancelled successfully",
        },
      ],
    });
  } else {
    res.status(400).json({ detail: "Invalid action" });
  }
};

// Quote Data Controllers
const getQuoteData = (req, res) => {
  const type = req.query.type;

  if (type === "get_quote_drop_down_options") {
    res.json({
      quote_drop_down_options_list: [
        {
          unique_exchange_options: ["NSE", "BSE"],
          unique_segment_options: ["EQ", "FUT", "OPT"],
          unique_symbol_options: ["RELIANCE", "TCS", "INFY"],
          unique_option_type_options: ["CE", "PE"],
          unique_strike_price_options: ["2500", "2600", "2700"],
          unique_expiry_date_options: ["2024-01-25", "2024-02-29"],
        },
      ],
    });
  } else if (type === "get_quote_data") {
    res.json({
      quote_data_list: [
        {
          tradingsymbol: "RELIANCE",
          instrument_token: 738561,
          lot_size: 1,
          depth: {
            buy: [{ price: 2500.5, quantity: 100 }],
            sell: [{ price: 2501.0, quantity: 150 }],
          },
          underlying_instrument_token: 738561,
        },
      ],
    });
  } else {
    res.status(400).json({ detail: "Invalid type" });
  }
};

const getOrderInitiationScripInfo = (req, res) => {
  res.json({
    margin_info: {
      initial_margin_required: 25000,
    },
    strategy_builder_info: {
      total_premium: 5000,
      premium_per_lot: 500,
      profit_probability: 65.5,
      breakeven_list: [2400, 2600],
      underlying_price: 2500,
      max_profit: 10000,
      max_loss: -5000,
    },
  });
};

// Broker Book Controllers
const getBrokerBook = (req, res) => {
  const type = req.query.type;
  const status = req.query.status;

  if (type === "order_book") {
    const orders = [
      {
        key: "474281b5-7a9a-4a8f-9659-2e8dff7be249_K306",
        broker_order_id: "474281b5-7a9a-4a8f-9659-2e8dff7be249",
        broker_client_code: "K306",
        exchange: "NSE",
        exchange_trading_symbol: "YESBANK",
        transaction_type: "BUY",
        order_type: "MARKET",
        order_price: 24.27,
        trigger_price: 0.0,
        order_lot: 3,
        order_quantity: 3,
        disclosed_quantity: 1,
        average_traded_price: 0.0,
        traded_quantity: 0,
        product_type: "DELIVERY",
        lot_size: 1,
        order_timestamp: "2025-10-13 10:42:27",
        status: "REJECTED",
        remarks:
          "YOUR ORDER HAS BEEN REJECTED DUE TO INSUFFICIENT FUNDS. AVAILABLE FUNDS - RS. 0.00. YOU REQUIRE RS. 72.90 FUNDS TO EXECUTE THIS ORDER.",
      },
      {
        key: "a1b2c3d4-e5f6-7890-abcd-ef1234567890_10115857",
        broker_order_id: "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
        broker_client_code: "10115857",
        exchange: "NSE",
        exchange_trading_symbol: "TATASTEEL",
        transaction_type: "BUY",
        order_type: "LIMIT",
        order_price: 675.877,
        trigger_price: 0.0,
        order_lot: 10,
        order_quantity: 10,
        disclosed_quantity: 2,
        average_traded_price: 0.0,
        traded_quantity: 0,
        product_type: "DELIVERY",
        lot_size: 1,
        order_timestamp: "2025-10-13 09:15:30",
        status: "OPEN",
        remarks: "",
      },
      {
        key: "b2c3d4e5-f6a7-8901-bcde-f12345678901_13811016",
        broker_order_id: "b2c3d4e5-f6a7-8901-bcde-f12345678901",
        broker_client_code: "13811016",
        exchange: "NSE",
        exchange_trading_symbol: "HDFCBANK",
        transaction_type: "SELL",
        order_type: "LIMIT",
        order_price: 1680.5,
        trigger_price: 0.0,
        order_lot: 5,
        order_quantity: 5,
        disclosed_quantity: 1,
        average_traded_price: 1680.5,
        traded_quantity: 5,
        product_type: "DELIVERY",
        lot_size: 1,
        order_timestamp: "2025-10-13 08:30:15",
        status: "COMPLETE",
        remarks: "Filled",
      },
      {
        key: "c3d4e5f6-a7b8-9012-cdef-123456789012_10115857",
        broker_order_id: "c3d4e5f6-a7b8-9012-cdef-123456789012",
        broker_client_code: "10115857",
        exchange: "BSE",
        exchange_trading_symbol: "GSPL",
        transaction_type: "BUY",
        order_type: "LIMIT",
        order_price: 45.65,
        trigger_price: 0.0,
        order_lot: 20,
        order_quantity: 20,
        disclosed_quantity: 3,
        average_traded_price: 45.65,
        traded_quantity: 20,
        product_type: "DELIVERY",
        lot_size: 1,
        order_timestamp: "2025-10-13 11:20:45",
        status: "COMPLETE",
        remarks: "Filled",
      },
      {
        key: "d4e5f6a7-b8c9-0123-def0-234567890123_13811016",
        broker_order_id: "d4e5f6a7-b8c9-0123-def0-234567890123",
        broker_client_code: "13811016",
        exchange: "NSE",
        exchange_trading_symbol: "KOTAKBANK",
        transaction_type: "BUY",
        order_type: "SL",
        order_price: 23456.65,
        trigger_price: 23400.0,
        order_lot: 2,
        order_quantity: 2,
        disclosed_quantity: 1,
        average_traded_price: 0.0,
        traded_quantity: 0,
        product_type: "DELIVERY",
        lot_size: 1,
        order_timestamp: "2025-10-13 10:55:20",
        status: "OPEN",
        remarks: "",
      },
      {
        key: "e5f6a7b8-c9d0-1234-ef01-345678901234_10115857",
        broker_order_id: "e5f6a7b8-c9d0-1234-ef01-345678901234",
        broker_client_code: "10115857",
        exchange: "NSE",
        exchange_trading_symbol: "RELIANCE",
        transaction_type: "SELL",
        order_type: "MARKET",
        order_price: 0.0,
        trigger_price: 0.0,
        order_lot: 15,
        order_quantity: 15,
        disclosed_quantity: 2,
        average_traded_price: 2450.25,
        traded_quantity: 15,
        product_type: "INTRADAY",
        lot_size: 1,
        order_timestamp: "2025-10-13 09:45:10",
        status: "COMPLETE",
        remarks: "Filled",
      },
      {
        key: "f6a7b8c9-d0e1-2345-f012-456789012345_K306",
        broker_order_id: "f6a7b8c9-d0e1-2345-f012-456789012345",
        broker_client_code: "K306",
        exchange: "NSE",
        exchange_trading_symbol: "TCS",
        transaction_type: "BUY",
        order_type: "LIMIT",
        order_price: 3520.75,
        trigger_price: 0.0,
        order_lot: 8,
        order_quantity: 8,
        disclosed_quantity: 1,
        average_traded_price: 0.0,
        traded_quantity: 0,
        product_type: "DELIVERY",
        lot_size: 1,
        order_timestamp: "2025-10-13 11:10:30",
        status: "OPEN",
        remarks: "",
      },
      {
        key: "a7b8c9d0-e1f2-3456-0123-567890123456_13811016",
        broker_order_id: "a7b8c9d0-e1f2-3456-0123-567890123456",
        broker_client_code: "13811016",
        exchange: "NSE",
        exchange_trading_symbol: "INFY",
        transaction_type: "SELL",
        order_type: "SL-M",
        order_price: 1820.5,
        trigger_price: 1815.0,
        order_lot: 12,
        order_quantity: 12,
        disclosed_quantity: 2,
        average_traded_price: 0.0,
        traded_quantity: 0,
        product_type: "DELIVERY",
        lot_size: 1,
        order_timestamp: "2025-10-13 10:25:15",
        status: "OPEN",
        remarks: "",
      },
      {
        key: "b8c9d0e1-f2a3-4567-1234-678901234567_10115857",
        broker_order_id: "b8c9d0e1-f2a3-4567-1234-678901234567",
        broker_client_code: "10115857",
        exchange: "NSE",
        exchange_trading_symbol: "ICICIBANK",
        transaction_type: "BUY",
        order_type: "MARKET",
        order_price: 0.0,
        trigger_price: 0.0,
        order_lot: 25,
        order_quantity: 25,
        disclosed_quantity: 3,
        average_traded_price: 985.75,
        traded_quantity: 25,
        product_type: "DELIVERY",
        lot_size: 1,
        order_timestamp: "2025-10-13 08:15:45",
        status: "COMPLETE",
        remarks: "Filled",
      },
      {
        key: "c9d0e1f2-a3b4-5678-2345-789012345678_K306",
        broker_order_id: "c9d0e1f2-a3b4-5678-2345-789012345678",
        broker_client_code: "K306",
        exchange: "NSE",
        exchange_trading_symbol: "WIPRO",
        transaction_type: "SELL",
        order_type: "LIMIT",
        order_price: 450.25,
        trigger_price: 0.0,
        order_lot: 30,
        order_quantity: 30,
        disclosed_quantity: 4,
        average_traded_price: 0.0,
        traded_quantity: 0,
        product_type: "INTRADAY",
        lot_size: 1,
        order_timestamp: "2025-10-13 11:30:00",
        status: "OPEN",
        remarks: "",
      },
      {
        key: "d0e1f2a3-b4c5-6789-3456-890123456789_13811016",
        broker_order_id: "d0e1f2a3-b4c5-6789-3456-890123456789",
        broker_client_code: "13811016",
        exchange: "NSE",
        exchange_trading_symbol: "BHARTIARTL",
        transaction_type: "BUY",
        order_type: "LIMIT",
        order_price: 1250.0,
        trigger_price: 0.0,
        order_lot: 18,
        order_quantity: 18,
        disclosed_quantity: 2,
        average_traded_price: 0.0,
        traded_quantity: 0,
        product_type: "DELIVERY",
        lot_size: 1,
        order_timestamp: "2025-10-13 09:20:30",
        status: "CANCELLED",
        remarks: "Order cancelled by user",
      },
      {
        key: "e1f2a3b4-c5d6-7890-4567-901234567890_10115857",
        broker_order_id: "e1f2a3b4-c5d6-7890-4567-901234567890",
        broker_client_code: "10115857",
        exchange: "NSE",
        exchange_trading_symbol: "AXISBANK",
        transaction_type: "SELL",
        order_type: "MARKET",
        order_price: 0.0,
        trigger_price: 0.0,
        order_lot: 7,
        order_quantity: 7,
        disclosed_quantity: 1,
        average_traded_price: 0.0,
        traded_quantity: 0,
        product_type: "DELIVERY",
        lot_size: 1,
        order_timestamp: "2025-10-13 10:05:15",
        status: "REJECTED",
        remarks: "INSUFFICIENT FUNDS. AVAILABLE FUNDS - RS. 0.00",
      },
    ];

    if (status === "open" || status === "OPEN") {
      res.json({ book_rows: orders.filter((o) => o.status === "OPEN") });
    } else if (status === "complete" || status === "COMPLETE") {
      res.json({ book_rows: orders.filter((o) => o.status === "COMPLETE") });
    } else if (status === "cancel" || status === "CANCELLED") {
      res.json({ book_rows: orders.filter((o) => o.status === "CANCELLED") });
    } else if (status === "reject" || status === "REJECTED") {
      res.json({ book_rows: orders.filter((o) => o.status === "REJECTED") });
    } else {
      res.json({ book_rows: orders });
    }
  } else if (type === "trade_book") {
    res.json({
      book_rows: [
        {
          broker_client_code: "CLIENT001",
          exchange: "NSE",
          exchange_trading_symbol: "RELIANCE",
          transaction_type: "BUY",
          traded_quantity: 10,
          average_traded_price: 2500.5,
          product_type: "DELIVERY",
          trade_timestamp: "2024-01-15T10:30:00Z",
          broker_order_id: "ORD001",
        },
      ],
    });
  } else if (type === "position_book") {
    res.json({
      book_rows: [
        {
          key: "K306_NSE_11915_DELIVERY",
          broker_client_code: "K306",
          exchange: "NSE",
          exchange_trading_symbol: "YESBANK",
          product_type: "DELIVERY",
          buy_quantity: 10,
          buy_price: 22.85,
          buy_value: 228.5,
          sell_quantity: 0,
          sell_price: 0.0,
          sell_value: 0.0,
          net_quantity: 10,
          net_value: 228.5,
          last_price: 22.85,
          pnl: 0.0,
          lot_size: 1,
        },
        {
          key: "K306_NFO_37054_DELIVERY",
          broker_client_code: "K306",
          exchange: "NFO",
          exchange_trading_symbol: "NIFTY",
          product_type: "DELIVERY",
          buy_quantity: 25,
          buy_price: 18500.5,
          buy_value: 462512.5,
          sell_quantity: 0,
          sell_price: 0.0,
          sell_value: 0.0,
          net_quantity: 25,
          net_value: 462512.5,
          last_price: 18520.75,
          pnl: 506.25,
          lot_size: 50,
        },
        {
          key: "K307_NSE_500325_DELIVERY",
          broker_client_code: "K307",
          exchange: "NSE",
          exchange_trading_symbol: "RELIANCE",
          product_type: "DELIVERY",
          buy_quantity: 15,
          buy_price: 2450.25,
          buy_value: 36753.75,
          sell_quantity: 5,
          sell_price: 2460.0,
          sell_value: 12300.0,
          net_quantity: 10,
          net_value: 24453.75,
          last_price: 2455.5,
          pnl: 52.5,
          lot_size: 1,
        },
        {
          key: "K308_BSE_532540_DELIVERY",
          broker_client_code: "K308",
          exchange: "BSE",
          exchange_trading_symbol: "TCS",
          product_type: "DELIVERY",
          buy_quantity: 20,
          buy_price: 3520.75,
          buy_value: 70415.0,
          sell_quantity: 0,
          sell_price: 0.0,
          sell_value: 0.0,
          net_quantity: 20,
          net_value: 70415.0,
          last_price: 3500.25,
          pnl: -410.0,
          lot_size: 1,
        },
        {
          key: "K309_NSE_11536_INTRADAY",
          broker_client_code: "K309",
          exchange: "NSE",
          exchange_trading_symbol: "INFY",
          product_type: "INTRADAY",
          buy_quantity: 30,
          buy_price: 1820.5,
          buy_value: 54615.0,
          sell_quantity: 30,
          sell_price: 1825.75,
          sell_value: 54772.5,
          net_quantity: 0,
          net_value: 0.0,
          last_price: 1823.0,
          pnl: 157.5,
          lot_size: 1,
        },
        {
          key: "K310_NSE_1333_DELIVERY",
          broker_client_code: "K310",
          exchange: "NSE",
          exchange_trading_symbol: "HDFCBANK",
          product_type: "DELIVERY",
          buy_quantity: 12,
          buy_price: 1680.25,
          buy_value: 20163.0,
          sell_quantity: 0,
          sell_price: 0.0,
          sell_value: 0.0,
          net_quantity: 12,
          net_value: 20163.0,
          last_price: 1695.5,
          pnl: 183.0,
          lot_size: 1,
        },
        {
          key: "K311_NFO_99926000_DELIVERY",
          broker_client_code: "K311",
          exchange: "NFO",
          exchange_trading_symbol: "BANKNIFTY",
          product_type: "DELIVERY",
          buy_quantity: 10,
          buy_price: 45200.0,
          buy_value: 452000.0,
          sell_quantity: 5,
          sell_price: 45350.0,
          sell_value: 226750.0,
          net_quantity: 5,
          net_value: 225250.0,
          last_price: 45300.5,
          pnl: 502.5,
          lot_size: 15,
        },
        {
          key: "K312_NSE_1594_DELIVERY",
          broker_client_code: "K312",
          exchange: "NSE",
          exchange_trading_symbol: "ICICIBANK",
          product_type: "DELIVERY",
          buy_quantity: 18,
          buy_price: 985.75,
          buy_value: 17743.5,
          sell_quantity: 0,
          sell_price: 0.0,
          sell_value: 0.0,
          net_quantity: 18,
          net_value: 17743.5,
          last_price: 975.25,
          pnl: -189.0,
          lot_size: 1,
        },
      ],
    });
  } else if (type === "holding_book") {
    res.json({
      book_rows: [
        {
          key: "10115857_BSE_INE618N01022",
          broker_client_code: "10115857",
          exchange: "BSE",
          exchange_trading_symbol: "TATASTEEL",
          eq_isin: "INE618N01022",
          haircut: 34,
          total_quantity: 345,
          t1_quantity: 675,
          collateral_quantity: 0,
          buy_price: 675.43,
          buy_value: 456.89,
          last_price: 45.65,
          current_value: 45.65,
          pnl: -45.65,
          pnl_pct: -3,
        },
        {
          key: "10115857_NSE_INE064C01022",
          broker_client_code: "10115857",
          exchange: "NSE",
          exchange_trading_symbol: "TATASTEEL",
          eq_isin: "INE064C01022",
          haircut: 0,
          total_quantity: 500,
          t1_quantity: 0,
          collateral_quantity: 0,
          buy_price: 1250.0,
          buy_value: 625000.0,
          last_price: 1200.0,
          current_value: 600000.0,
          pnl: -23456.65,
          pnl_pct: -4,
        },
        {
          key: "10115857_NSE_INE040A01034",
          broker_client_code: "10115857",
          exchange: "NSE",
          exchange_trading_symbol: "HDFCBANK",
          eq_isin: "INE040A01034",
          haircut: 0,
          total_quantity: 100,
          t1_quantity: 0,
          collateral_quantity: 0,
          buy_price: 1650.0,
          buy_value: 165000.0,
          last_price: 1683.5,
          current_value: 168350.0,
          pnl: 345.65,
          pnl_pct: 2,
        },
        {
          key: "10115857_BSE_INE628B01034",
          broker_client_code: "10115856",
          exchange: "BSE",
          exchange_trading_symbol: "OROSMITHS",
          eq_isin: "INE628B01034",
          haircut: 0,
          total_quantity: 10,
          t1_quantity: 0,
          collateral_quantity: 0,
          buy_price: 1.1,
          buy_value: 11.0,
          last_price: 4.02,
          current_value: 40.2,
          pnl: 29.2,
          pnl_pct: 265.45,
        },
        {
          key: "10115857_NSE_INE123A01045",
          broker_client_code: "10115858",
          exchange: "NSE",
          exchange_trading_symbol: "TATASTEEL",
          eq_isin: "INE123A01045",
          haircut: 0,
          total_quantity: 200,
          t1_quantity: 0,
          collateral_quantity: 0,
          buy_price: 150.0,
          buy_value: 30000.0,
          last_price: 147.0,
          current_value: 29400.0,
          pnl: -23456.65,
          pnl_pct: -2,
        },
        {
          key: "10115857_NSE_INE451A01023",
          broker_client_code: "10115859",
          exchange: "NSE",
          exchange_trading_symbol: "JIOFIN",
          eq_isin: "INE451A01023",
          haircut: 0,
          total_quantity: 150,
          t1_quantity: 0,
          collateral_quantity: 0,
          buy_price: 280.0,
          buy_value: 42000.0,
          last_price: 305.2,
          current_value: 45780.0,
          pnl: 345.65,
          pnl_pct: 9,
        },
        {
          key: "10115857_NSE_INE134A01015",
          broker_client_code: "10115857",
          exchange: "NSE",
          exchange_trading_symbol: "KEC",
          eq_isin: "INE134A01015",
          haircut: 0,
          total_quantity: 300,
          t1_quantity: 0,
          collateral_quantity: 0,
          buy_price: 450.0,
          buy_value: 135000.0,
          last_price: 468.0,
          current_value: 140400.0,
          pnl: 345.65,
          pnl_pct: 4,
        },
        {
          key: "10115857_NSE_INE009A01021",
          broker_client_code: "10115857",
          exchange: "NSE",
          exchange_trading_symbol: "INFY",
          eq_isin: "INE009A01021",
          haircut: 0,
          total_quantity: 50,
          t1_quantity: 0,
          collateral_quantity: 0,
          buy_price: 1850.0,
          buy_value: 92500.0,
          last_price: 1813.0,
          current_value: 90650.0,
          pnl: -45.65,
          pnl_pct: -2,
        },
      ],
    });
  } else if (type === "margin_statement") {
    res.json({
      statement_rows: [
        {
          broker_client_code: "CLIENT001",
          available_margin: 1000000,
          used_margin: 25000,
          total_margin: 1025000,
        },
        {
          broker_client_code: "CLIENT002",
          available_margin: 500000,
          used_margin: 17500,
          total_margin: 517500,
        },
      ],
    });
  } else {
    res.status(400).json({ detail: "Invalid type" });
  }
};

// Strategy Profiling Controllers
const getSegregateTradesColumns = (req, res) => {
  res.json([
    { key: "broker_code", label: "Broker Code", sortable: true },
    { key: "trading_symbol", label: "Trading Symbol", sortable: true },
    { key: "total_qty", label: "Total Qty", sortable: true },
    { key: "price", label: "Price", sortable: true },
    { key: "transaction", label: "Transaction", sortable: true },
    { key: "date_time", label: "Date & Time", sortable: true },
    { key: "expiry_date", label: "Expiry Date", sortable: true },
    { key: "exchange", label: "Exchange", sortable: true },
    { key: "symbol_type", label: "Symbol Type", sortable: true },
    { key: "strike", label: "Strike", sortable: true },
  ]);
};

const handleSegregateTrades = (req, res) => {
  const { action, date_filter, strategy_filter } = req.body;

  if (action === "get") {
    const trades = [
      {
        id: 1,
        broker_code: "10115857",
        trading_symbol: "HDFCBANK",
        total_qty: 345,
        price: 775,
        transaction: 2354,
        date_time: "5/03/2025, 01:30:45",
        expiry_date: "5/03/2025",
        exchange: "NSE",
        symbol_type: "EQ",
        strike: "-",
      },
      {
        id: 2,
        broker_code: "10115858",
        trading_symbol: "KOTAKBANK",
        total_qty: 434,
        price: 2354,
        transaction: 344,
        date_time: "5/03/2025, 01:30:45",
        expiry_date: "5/03/2025",
        exchange: "NSE",
        symbol_type: "EQ",
        strike: "-",
      },
      {
        id: 3,
        broker_code: "10115859",
        trading_symbol: "TATASTEEL",
        total_qty: 876,
        price: 7657,
        transaction: 887,
        date_time: "5/03/2025, 01:30:45",
        expiry_date: "5/03/2025",
        exchange: "NSE",
        symbol_type: "EQ",
        strike: "-",
      },
      {
        id: 4,
        broker_code: "10115860",
        trading_symbol: "FMGOETZE",
        total_qty: 654,
        price: 323,
        transaction: 765,
        date_time: "5/03/2025, 01:30:45",
        expiry_date: "5/03/2025",
        exchange: "NSE",
        symbol_type: "EQ",
        strike: "-",
      },
    ];

    res.json({
      data: trades,
      trades: trades,
    });
  } else if (action === "upload") {
    res.json({
      error_rows: [],
      message: "File uploaded successfully",
    });
  } else if (action === "segregate") {
    res.json({
      status: true,
      message: "Trades segregated successfully",
    });
  } else {
    res.status(400).json({ detail: "Invalid action" });
  }
};

const getStrategyTransactionsColumns = (req, res) => {
  res.json([
    { key: "broker_code", label: "Broker Code", sortable: true },
    { key: "trading_symbol", label: "Trading Symbol", sortable: true },
    { key: "total_qty", label: "Total Qty", sortable: true },
    { key: "price", label: "Price", sortable: true },
    { key: "transaction", label: "Transaction", sortable: true },
    { key: "date_time", label: "Date & Time", sortable: true },
    { key: "expiry_date", label: "Expiry Date", sortable: true },
    { key: "batch_id", label: "Batch ID", sortable: true },
    { key: "exchange", label: "Exchange", sortable: true },
    { key: "symbol_type", label: "Symbol Type", sortable: true },
    { key: "strike", label: "Strike", sortable: true },
  ]);
};

const handleStrategyTransactions = (req, res) => {
  const { action, strategy_id, date_filter } = req.body;

  if (action === "get") {
    const baseTransactions = [
      {
        id: `${strategy_id}_1`,
        broker_code: "10115857",
        trading_symbol: "HDFCBANK",
        total_qty: 345,
        price: 775,
        transaction: 2354,
        date_time: "5/03/2025, 01:30:45",
        expiry_date: "5/03/2025",
        batch_id: "10115867",
        exchange: "NSE",
        symbol_type: "EQ",
        strike: "-",
      },
      {
        id: `${strategy_id}_2`,
        broker_code: "10115858",
        trading_symbol: "KOTAKBANK",
        total_qty: 434,
        price: 2354,
        transaction: 344,
        date_time: "5/03/2025, 01:30:45",
        expiry_date: "5/03/2025",
        batch_id: "10115868",
        exchange: "NSE",
        symbol_type: "EQ",
        strike: "-",
      },
      {
        id: `${strategy_id}_3`,
        broker_code: "10115859",
        trading_symbol: "TATASTEEL",
        total_qty: 876,
        price: 7657,
        transaction: 887,
        date_time: "5/03/2025, 01:30:45",
        expiry_date: "5/03/2025",
        batch_id: "10115869",
        exchange: "NSE",
        symbol_type: "EQ",
        strike: "-",
      },
      {
        id: `${strategy_id}_4`,
        broker_code: "10115860",
        trading_symbol: "FMGOETZE",
        total_qty: 654,
        price: 323,
        transaction: 765,
        date_time: "5/03/2025, 01:30:45",
        expiry_date: "5/03/2025",
        batch_id: "10115870",
        exchange: "NSE",
        symbol_type: "EQ",
        strike: "-",
      },
      {
        id: `${strategy_id}_5`,
        broker_code: "10115861",
        trading_symbol: "RELIANCE",
        total_qty: 234,
        price: 2456,
        transaction: 567,
        date_time: "5/03/2025, 01:30:45",
        expiry_date: "5/03/2025",
        batch_id: "10115871",
        exchange: "NSE",
        symbol_type: "EQ",
        strike: "-",
      },
      {
        id: `${strategy_id}_6`,
        broker_code: "10115862",
        trading_symbol: "TCS",
        total_qty: 567,
        price: 3456,
        transaction: 789,
        date_time: "5/03/2025, 01:30:45",
        expiry_date: "5/03/2025",
        batch_id: "10115872",
        exchange: "NSE",
        symbol_type: "EQ",
        strike: "-",
      },
      {
        id: `${strategy_id}_7`,
        broker_code: "10115863",
        trading_symbol: "INFY",
        total_qty: 789,
        price: 1234,
        transaction: 890,
        date_time: "5/03/2025, 01:30:45",
        expiry_date: "5/03/2025",
        batch_id: "10115873",
        exchange: "NSE",
        symbol_type: "EQ",
        strike: "-",
      },
      {
        id: `${strategy_id}_8`,
        broker_code: "10115864",
        trading_symbol: "WIPRO",
        total_qty: 456,
        price: 5678,
        transaction: 901,
        date_time: "5/03/2025, 01:30:45",
        expiry_date: "5/03/2025",
        batch_id: "10115874",
        exchange: "NSE",
        symbol_type: "EQ",
        strike: "-",
      },
    ];

    // Generate additional rows to reach 128 total
    const additionalRows = [];
    for (let i = 9; i <= 128; i++) {
      additionalRows.push({
        id: `${strategy_id}_${i}`,
        broker_code: `101158${String(56 + i).padStart(2, "0")}`,
        trading_symbol: `STOCK${i}`,
        total_qty: Math.floor(Math.random() * 1000) + 100,
        price: Math.floor(Math.random() * 5000) + 100,
        transaction: Math.floor(Math.random() * 2000) + 100,
        date_time: "5/03/2025, 01:30:45",
        expiry_date: "5/03/2025",
        batch_id: `101158${String(66 + i).padStart(2, "0")}`,
        exchange: "NSE",
        symbol_type: "EQ",
        strike: "-",
      });
    }

    const allTransactions = [...baseTransactions, ...additionalRows];

    res.json({
      data: allTransactions,
      transactions: allTransactions,
    });
  } else {
    res.status(400).json({ detail: "Invalid action" });
  }
};

module.exports = {
  handleBulkOrder,
  downloadBulkOrderTemplate,
  getBulkOrderColumns,
  initiateOrder,
  modifyOrder,
  getQuoteData,
  getOrderInitiationScripInfo,
  getBrokerBook,
  getSegregateTradesColumns,
  handleSegregateTrades,
  getStrategyTransactionsColumns,
  handleStrategyTransactions,
};

