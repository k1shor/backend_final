const { DataTypes } = require("sequelize");
const { sequelize } = require("../db/connection");
const { generateObjectId } = require("../utils/objectId");

const CustomTour = sequelize.define(
  "customTours",
  {
    _id: {
      type: DataTypes.STRING(24),
      primaryKey: true,
      defaultValue: generateObjectId,
    },
    userId: {
      type: DataTypes.STRING(24),
      allowNull: false,
    },
    itinerary: {
      type: DataTypes.JSON,
      defaultValue: [],
    },
    totalPrice: {
      type: DataTypes.FLOAT,
      defaultValue: 0,
    },
    status: {
      type: DataTypes.ENUM(
        "pending",
        "confirmed",
        "cancelled",
        "completed",
        "refunded"
      ),
      defaultValue: "pending",
    },
    travelerCount: {
      type: DataTypes.INTEGER,
      defaultValue: 1,
    },
    guideId: DataTypes.STRING(24),
    guideCost: {
      type: DataTypes.FLOAT,
      defaultValue: 0,
    },
    paymentMethod: {
      type: DataTypes.ENUM("esewa", "stripe", "none"),
      defaultValue: "none",
    },
  }
);

module.exports = CustomTour;