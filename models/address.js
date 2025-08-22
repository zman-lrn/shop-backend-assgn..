module.exports = (sequelize, DataTypes) => {
  const Address = sequelize.define(
    "Address",
    {
      name: DataTypes.STRING,
      user_id: DataTypes.INTEGER,
    },
    {}
  );

  Address.associate = function (models) {
    Address.belongsTo(models.User, { foreignKey: "user_id" });
  };

  return Address;
};
