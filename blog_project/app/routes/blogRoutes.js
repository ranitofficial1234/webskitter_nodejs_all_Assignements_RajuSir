const express = require("express");
const router = express.Router();
const blogController = require("../controller/blogController");
const auth = require("../middleware/auth");
const role = require("../middleware/role");


// AUTHOR
router.post("/create", auth, role.checkRoles("author"), blogController.createBlog);
router.get("/my", auth, role.checkRoles("author"), blogController.myBlogs);

// USER
router.get("/published", auth, role.checkRoles("user", "author", "admin"), blogController.publishedBlogs);

// ADMIN
router.get("/all", auth, role.checkRoles("admin"), blogController.allBlogs);
router.put("/publish/:id", auth, role.checkRoles("admin"), blogController.publishBlog);
router.delete("/:id", auth, role.checkRoles("admin"), blogController.deleteBlog);

module.exports = router;