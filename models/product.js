module.exports = (sequelize, DataTypes) => {
  const Product = sequelize.define(
    "Product",
    {
      name: DataTypes.STRING,
      description: DataTypes.STRING,
      price: DataTypes.INTEGER,
      category_id: DataTypes.INTEGER,
      quantity: DataTypes.INTEGER,
    },
    {}
  );

  Product.associate = function (models) {
    Product.belongsTo(models.Category, { foreignKey: "category_id" });
    Product.hasMany(models.ProductImage, { foreignKey: "product_id" });
    Product.hasMany(models.OrderItem, { foreignKey: "product_id" });
    Product.hasMany(models.Cart, { foreignKey: "product_id" });
  };

  return Product;
};
