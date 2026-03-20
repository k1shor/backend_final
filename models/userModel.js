const { DataTypes } = require("sequelize");
const { sequelize } = require("../db/connection");
const { generateObjectId } = require("../utils/objectId");

const User = sequelize.define(
  "users",
  {
    _id: {
      type: DataTypes.STRING(24),
      primaryKey: true,
      allowNull: false,
      defaultValue: generateObjectId,
    },
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { len: [3, 255] },
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    role: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    image: DataTypes.STRING,
    age: DataTypes.INTEGER,
    experience: DataTypes.INTEGER,
    dailyRate: {
      type: DataTypes.FLOAT,
      defaultValue: 0,
    },
    bio: DataTypes.TEXT,
    specialization: DataTypes.STRING,
    maxWeight: {
      type: DataTypes.FLOAT,
      defaultValue: 0,
    },
    isVerified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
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

module.exports = User;