module.exports = (sequelize, DataTypes) => {
  const ProductImage = sequelize.define(
    "ProductImage",
    {
      image: DataTypes.STRING,
      product_id: DataTypes.INTEGER,
    },
    {}
  );

  ProductImage.associate = function (models) {
    ProductImage.belongsTo(models.Product, { foreignKey: "product_id" });
  };

  return ProductImage;
};
