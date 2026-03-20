const { DataTypes } = require("sequelize");
const { sequelize } = require("../db/connection");
const { generateObjectId } = require("../utils/objectId");

const Destination = sequelize.define(
  "destinations",
  {
    _id: {
      type: DataTypes.STRING(24),
      primaryKey: true,
      allowNull: false,
      defaultValue: generateObjectId,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    images: {
      type: DataTypes.JSON,
      defaultValue: [],
    },
    descriptions: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    location: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    price: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    duration: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    discount: {
      type: DataTypes.FLOAT,
      defaultValue: 0,
    },
    groupSize: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("active", "not-active"),
      defaultValue: "active",
    },
    availability: {
      type: DataTypes.JSON,
      defaultValue: [],
    },
    isBestSeller: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    isNewTrip: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    isPromo: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    itinerary: {
      type: DataTypes.JSON,
      defaultValue: [],
    },
    inclusions: {
      type: DataTypes.JSON,
      defaultValue: { included: [], notIncluded: [] },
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

module.exports = Destination;