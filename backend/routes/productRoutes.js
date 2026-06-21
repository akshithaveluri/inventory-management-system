const express = require("express");
const router = express.Router();

const productController =
require("../controllers/productController");

router.get("/products",
    productController.getProducts);

router.post("/products",
    productController.addProduct);

router.put("/products/:id",
    productController.updateProduct);

router.delete("/products/:id",
    productController.deleteProduct);

router.post("/stock-in",
    productController.stockIn);

router.post("/stock-out",
    productController.stockOut);

router.get("/history",
    productController.getHistory);

module.exports = router;