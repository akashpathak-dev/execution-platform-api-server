// Broker Gateway Routes
const express = require("express");
const router = express.Router();
const brokerGatewayController = require("../controllers/brokerGatewayController");

// Bulk Order routes
router.post("/bulk-order/", brokerGatewayController.handleBulkOrder);
router.get("/bulk-order/", brokerGatewayController.downloadBulkOrderTemplate);
router.get(
  "/bulk-order/columns",
  brokerGatewayController.getBulkOrderColumns
);

// Order routes
router.post("/order-initiate/", brokerGatewayController.initiateOrder);
router.post("/order-modification/", brokerGatewayController.modifyOrder);

// Quote Data routes
router.get("/get-quote-data/", brokerGatewayController.getQuoteData);
router.get(
  "/get-order-initiation-scrip-info/",
  brokerGatewayController.getOrderInitiationScripInfo
);

// Broker Book routes
router.get("/broker-book/", brokerGatewayController.getBrokerBook);

// Strategy Profiling routes
router.get(
  "/segregate-trades/columns",
  brokerGatewayController.getSegregateTradesColumns
);
router.post("/segregate-trades/", brokerGatewayController.handleSegregateTrades);
router.get(
  "/strategy-transactions/columns",
  brokerGatewayController.getStrategyTransactionsColumns
);
router.post(
  "/strategy-transactions/",
  brokerGatewayController.handleStrategyTransactions
);

module.exports = router;

