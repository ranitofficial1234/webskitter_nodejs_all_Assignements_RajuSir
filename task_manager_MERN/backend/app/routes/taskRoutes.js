const express = require("express");
const router = express.Router();
const TaskController = require("../controllers/taskController");
const AuthorizeRoles = require("../middlewares/roleMidlleware");
const AuthMidlleware = require("../middlewares/authMIddleware");
const UploadMiddleware = require("../middlewares/uploadMiddleware");

router.get("/get", AuthMidlleware, TaskController.getTask);
router.post(
  "/create",
  AuthMidlleware,
  AuthorizeRoles("admin", "manager"),
  TaskController.createTask
);
router.put(
  "/update/:id",
  AuthMidlleware,
  AuthorizeRoles("admin", "manager", "employee"),
  TaskController.updateTask
);
router.delete(
  "/:id",
  AuthMidlleware,
  AuthorizeRoles("admin", "manager"),
  TaskController.deleteTask
);
router.post('/upload/:id',AuthMidlleware,UploadMiddleware.single('file'),TaskController.uploadAttachment)

module.exports = router;
