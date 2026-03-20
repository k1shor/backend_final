const { DataTypes } = require("sequelize");
const { sequelize } = require("../db/connection");
const { generateObjectId } = require("../utils/objectId");

const Review = sequelize.define(
  "reviews",
  {
    _id: {
      type: DataTypes.STRING(24),
      primaryKey: true,
      allowNull: false,
      defaultValue: generateObjectId,
    },
    user: {
      type: DataTypes.STRING(24),
      allowNull: false,
    },
    destination: {
      type: DataTypes.STRING(24),
      allowNull: false,
    },
    rating: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    comment: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    images: {
      type: DataTypes.JSON,
      defaultValue: [],
    },
    guide: {
      type: DataTypes.STRING(24),
    },
  },
  {
    hooks: {
      beforeValidate: (instance) => {
        if (!instance._id) instance._id = generateObjectId();
      },
    },
  }
);

module.exports = Review;