const express = require("express");
const router = express.Router();
const LabelController = require("../controllers/LabelController");
const { protect } = require("../middleware/authMiddleware");

router.use(protect);

router.get("/", LabelController.listLabels);
router.post("/", LabelController.addLabel);
router.put("/:id", LabelController.editLabel);
router.delete("/:id", LabelController.deleteLabel);

module.exports = router;
