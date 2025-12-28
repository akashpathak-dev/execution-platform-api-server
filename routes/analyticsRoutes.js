// Analytics Routes
const express = require("express");
const router = express.Router();
const analyticsController = require("../controllers/analyticsController");

router.get(
  "/table-schema/holding_book_columns/",
  analyticsController.getHoldingBookColumns
);
router.get(
  "/table-schema/position_book_columns/",
  analyticsController.getPositionBookColumns
);
router.get(
  "/table-schema/trade_book_columns/",
  analyticsController.getTradeBookColumns
);
router.get(
  "/table-schema/order_book_columns/",
  analyticsController.getOrderBookColumns
);

module.exports = router;

