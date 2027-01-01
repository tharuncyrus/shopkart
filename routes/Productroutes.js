import express from "express";
import {adminMiddleware} from "../middlewares/Adminmiddleware.js"
import upload from "../middlewares/Imagemiddleware.js"
import { addtocart, getcart ,updateQuantity ,removeFromCart} from "../controls/Cartcontrols.js";

import {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct
} from "../controls/Productcontrols.js";
import { userMiddleware } from "../middlewares/Usermiddleware.js";

const router = express.Router();

// router.post("/add-products",adminMiddleware, createProduct);
router.post("/add-products",upload.single("image") ,createProduct);
router.post("/addtocart",userMiddleware,addtocart)

router.get("/cart-product",userMiddleware,getcart)
router.put("/update/:productId",userMiddleware,updateProduct)
router.delete('/delete/:productId',userMiddleware,removeFromCart)
router.get("/get-products", getProducts);

router.get("/get-product/:id", getProduct);

router.put("/:id",adminMiddleware, updateProduct);

router.delete("/:id",adminMiddleware, deleteProduct);

export default router;