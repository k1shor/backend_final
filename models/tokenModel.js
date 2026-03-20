const { DataTypes } = require("sequelize");
const { sequelize } = require("../db/connection");
const { generateObjectId } = require("../utils/objectId");

const Token = sequelize.define(
  "tokens",
  {
    _id: {
      type: DataTypes.STRING(24),
      primaryKey: true,
      allowNull: false,
      defaultValue: generateObjectId,
    },
    token: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    user: {
      type: DataTypes.STRING(24),
      allowNull: false,
    },
  },
  {
    updatedAt: false,
    hooks: {
      beforeValidate: (instance) => {
        if (!instance._id) instance._id = generateObjectId();
      },
    },
  }
);

module.exports = Token;