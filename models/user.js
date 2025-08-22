module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define(
    "User",
    {
      first_name: DataTypes.STRING,
      last_name: DataTypes.STRING,
      phone_number: DataTypes.STRING,
    },
    {}
  );

  User.associate = function (models) {
    User.hasMany(models.Address, { foreignKey: "user_id" });
    User.hasMany(models.Order, { foreignKey: "user_id" });
    User.hasMany(models.Cart, { foreignKey: "user_id" });
  };

  return User;
};
