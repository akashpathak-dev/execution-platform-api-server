// User Routes
const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");

// Client routes
router.get("/clients/", userController.getClients);
router.post("/clients/", userController.createClient);
router.put("/clients/:id/", userController.updateClient);
router.delete("/clients/:id/", userController.deleteClient);

// Trader routes
router.get("/traders/", userController.getTraders);
router.post("/traders/", userController.createTrader);
router.put("/traders/:id/", userController.updateTrader);
router.delete("/traders/:id/", userController.deleteTrader);

module.exports = router;

