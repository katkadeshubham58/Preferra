const express = require("express");
const {
  getSingleProductImage,
  getBulkProductImages,
} = require("../controllers/imageController");

const router = express.Router();

router.get("/:productName", getSingleProductImage);
router.post("/", getBulkProductImages);

module.exports = router;
