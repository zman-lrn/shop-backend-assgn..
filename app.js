const express = require("express");
const bodyParser = require("body-parser");
const { sequelize } = require("./models");

const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const app = express();
app.use(bodyParser.json());

app.use("/users", userRoutes);
app.use("/products", productRoutes);
app.use("/cart", cartRoutes);
app.use("/orders", orderRoutes);
app.use("/categories", categoryRoutes);

app.listen(4000, async () => {
  console.log(" running on  4000");
  await sequelize.authenticate();
  console.log("db connected!");
});
