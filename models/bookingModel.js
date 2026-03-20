const { DataTypes } = require("sequelize");
const { sequelize } = require("../db/connection");
const { generateObjectId } = require("../utils/objectId");

const Booking = sequelize.define(
  "bookings",
  {
    _id: {
      type: DataTypes.STRING(24),
      primaryKey: true,
      allowNull: false,
      defaultValue: generateObjectId,
    },
    userId: {
      type: DataTypes.STRING(24),
      allowNull: false,
    },
    destinationId: {
      type: DataTypes.STRING(24),
      allowNull: false,
    },
    travelerCount: {
      type: DataTypes.INTEGER,
      defaultValue: 1,
    },
    bookingDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    hasGuide: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    hasPorter: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    guideId: DataTypes.STRING(24),
    guideCost: {
      type: DataTypes.FLOAT,
      defaultValue: 0,
    },
    porterId: DataTypes.STRING(24),
    porterCost: {
      type: DataTypes.FLOAT,
      defaultValue: 0,
    },
    totalPrice: {
      type: DataTypes.FLOAT,
      allowNull: false,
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
    refundAmount: {
      type: DataTypes.FLOAT,
      defaultValue: 0,
    },
    paymentMethod: {
      type: DataTypes.ENUM("esewa", "stripe", "none"),
      defaultValue: "esewa",
    },
    transactionId: {
      type: DataTypes.STRING,
      unique: true,
    },
    bookedAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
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

module.exports = Booking;