const { Order, OrderItem } = require("../models");

const createOrder = async (req, res) => {
  try {
    const { user_id, items } = req.body;
    const order = await Order.create({ user_id });
    const orderItems = items.map((i) => ({ ...i, order_id: order.id }));
    await OrderItem.bulkCreate(orderItems);
    res.json({ order, orderItems });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getOrders = async (req, res) => {
  try {
    const { userId } = req.params;

    const orders = await Order.findAll({
      where: { user_id: userId },
      include: [
        {
          model: OrderItem,
          include: ["Product"],
        },
      ],
    });

    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updateOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const { user_id, items } = req.body;

    if (user_id) {
      await Order.update({ user_id }, { where: { id } });
    }

    if (items && Array.isArray(items)) {
      for (const i of items) {
        const orderItem = await OrderItem.findOne({
          where: { order_id: id, product_id: i.product_id },
        });

        if (orderItem) {
          await orderItem.update({ quantity: i.quantity });
        } else {
          await OrderItem.create({
            order_id: id,
            product_id: i.product_id,
            quantity: i.quantity,
          });
        }
      }
    }

    const updatedOrder = await Order.findByPk(id, {
      include: [{ model: OrderItem, include: ["Product"] }],
    });

    res.json(updatedOrder);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;

    await OrderItem.destroy({ where: { order_id: id } });

    await Order.destroy({ where: { id } });

    res.json({ message: "Order and items deleted " });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { deleteOrder, updateOrder, getOrders, createOrder };
