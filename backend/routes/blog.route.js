const router = require("express").Router();
const BlogController = require("../controllers/blog.controller");
const upload = require("../utils/upload");
const { verifyAuth } = require("../middleware/verify");

router.post("/", verifyAuth, upload.single("b_image"), BlogController.store);
router.get("/", verifyAuth, BlogController.index);
router.put("/", verifyAuth, upload.single("b_image"), BlogController.update);
router.delete("/:id", verifyAuth, BlogController.trash);

module.exports = router;
