const { DataTypes } = require("sequelize");
const { sequelize } = require("../db/connection");
const { generateObjectId } = require("../utils/objectId");

const City = sequelize.define(
  "cities",
  {
    _id: {
      type: DataTypes.STRING(24),
      primaryKey: true,
      allowNull: false,
      defaultValue: generateObjectId,
    },
    cityname: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
  },
  { timestamps: false }
);

module.exports = City;