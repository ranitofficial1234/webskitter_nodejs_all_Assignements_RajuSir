const express = require("express");
const router = express.Router();
const ReportController = require("../controllers/ReportController");
const { protect } = require("../middleware/authMiddleware");

router.use(protect);

router.get("/summary",ReportController.getTaskSummary);
router.get("/stats", ReportController.getTaskStatistics);
router.post("/email-summary", ReportController.sendSummaryEmail);

module.exports = router;
