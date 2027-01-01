import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

export const addtocart = async (req, res) => {
  try {
    const userId = req.userId;
    const { productId, quantity } = req.body;

    if (!Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({
        msg: "Quantity needs to be minimum of 1"
      });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        msg: "Product not found"
      });
    }

    let cartuser = await Cart.findOne({ user: userId });

    if (!cartuser) {
      cartuser = await Cart.create({
        user: userId,
        items: [{
          product: productId,
          quantity: quantity
        }]
      });

      await cartuser.populate("items.product");

      return res.status(201).json({
        msg: "Product added to cart successfully",
        cartuser
      });
    }

    const itemcount = cartuser.items.findIndex(
      item => item.product.toString() === productId.toString()
    );

    if (itemcount !== -1) {
      cartuser.items[itemcount].quantity += quantity;
    } else {
      cartuser.items.push({
        product: productId,
        quantity: quantity
      });
    }

    await cartuser.save();
    await cartuser.populate("items.product");

    return res.status(200).json({
      msg: "Product added to cart successfully",
      cartuser
    });

  } catch (error) {
    return res.status(500).json({
      msg: error.message
    });
  }
};


export const getcart = async (req, res) => {
  try {

    const cart = await Cart.findOne({
      user: req.userId
    }).populate("items.product");

    return res.status(200).json({
      cart: cart || { items: [] }
    });

  } catch (error) {

    return res.status(500).json({
      msg: error.message
    });

  }
};


// export const updateQuantity = async (req, res) => {
//   try {
//     const {  quantity } = req.body;
//     const {productId} =req.params
//     const cart = await Cart.findOne({ user: req.userId });
//     if (!cart) {
//       return res.status(404).json({ msg: "Cart not found" });
//     }

//     if (quantity === 0) {
//       cart.items = cart.items.filter(
//         item => item.product.toString() !== productId.toString()
//       );
//       await cart.save();
//       return res.json({ success: true, message: "Product removed", cart });
//     }

//     const item = cart.items.find(
//       item => item.product.toString() === productId.toString()
//     );

//     if (!item) {
//       return res.status(404).json({ msg: "Product not in cart" });
//     }

//     item.quantity = quantity;
//     await cart.save();

//     res.json({
//       success: true,
//       message: "Quantity updated",
//       cart
//     });

//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

export const updateQuantity = async (req, res) => {
  try {
    const { quantity } = req.body;
    const { productId } = req.params;

    if (!productId || quantity === undefined) {
      return res.status(400).json({
        message: "ProductId and quantity are required"
      });
    }

    const updatedQuantity = Number(quantity);

    if (!Number.isInteger(updatedQuantity) || updatedQuantity < 0) {
      return res.status(400).json({
        message: "Invalid quantity"
      });
    }

    // Find cart
    const cart = await Cart.findOne({
      user: req.userId
    });

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found"
      });
    }

    // Find cart item
    const item = cart.items.find(
      item => item.product.toString() === productId
    );

    if (!item) {
      return res.status(404).json({
        message: "Product not found in cart"
      });
    }

    // Remove product
    if (updatedQuantity === 0) {
      cart.items = cart.items.filter(
        item => item.product.toString() !== productId
      );
    } else {
      item.quantity = updatedQuantity;
    }

    await cart.save();

    return res.status(200).json({
      success: true,
      message: updatedQuantity === 0
        ? "Product removed"
        : "Quantity updated",
      cart
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
export const removeFromCart = async(req, res)=>{
    try {
        const cart = await Cart.findOneAndUpdate(
            {user: req.userId},
            {$pull: {items: {product: req.params.productId}}}, 
            {after:true}
        )
        res.json({
            success:true,
            message:"Product removed",
            cart
        })
    } catch (error) {
        res.status(500).json({ message: error.message });
    }   
}