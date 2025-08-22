const { Cart, Product } = require("../models");

const addToCart = async (req, res) => {
  try {
    const cart = await Cart.create(req.body);
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getCart = async (req, res) => {
  try {
    const { userId } = req.params;
    const cart = await Cart.findAll({
      where: { user_id: userId },
      include: [Product],
    });
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updateCart = async (req, res) => {
  try {
    const { id } = req.params;
    await Cart.update(req.body, { where: { id } });
    const updated = await Cart.findByPk(id);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteCartItem = async (req, res) => {
  try {
    const { id } = req.params;
    await Cart.destroy({ where: { id } });
    res.json({ message: "Cart deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
module.exports = { addToCart, getCart, updateCart, deleteCartItem };
