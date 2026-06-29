const express = require("express");
const tipController = require("../controllers/tipController");

const router = express.Router();

router.get("/status", tipController.status);
router.post("/tips/calculate", tipController.calculate);
router.get("/tips/history", tipController.history);
router.get("/tips/stats", tipController.stats);
router.delete("/tips/history", tipController.clearHistory);
router.delete("/tips/history/:id", tipController.remove);

module.exports = router;