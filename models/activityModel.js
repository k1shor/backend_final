const { DataTypes } = require("sequelize");
const { sequelize } = require("../db/connection");
const { generateObjectId } = require("../utils/objectId");

const Activity = sequelize.define(
  "activities",
  {
    _id: {
      type: DataTypes.STRING(24),
      primaryKey: true,
      defaultValue: generateObjectId,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    cost: {
      type: DataTypes.FLOAT,
      defaultValue: 0,
    },
    places: {
      type: DataTypes.STRING(24),
      allowNull: false,
    },
    description: DataTypes.TEXT,
    category: DataTypes.STRING,
    preferredTime: {
      type: DataTypes.JSON,
      defaultValue: ["Any"],
    },
  }
);

module.exports = Activity;