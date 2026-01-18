const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const User2 = sequelize.define("User2", {
  googleId: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  accessToken: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  refreshToken: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
}, {
  indexes: [
    { unique: true, fields: ['email'] }, // Explicit unique constraint
  ]
});

module.exports = User2;
