const { DataTypes } = require("sequelize");
const { sequelize } = require("../db/connection");
const { generateObjectId } = require("../utils/objectId");

const Faq = sequelize.define(
  "faqs",
  {
    _id: {
      type: DataTypes.STRING(24),
      primaryKey: true,
      allowNull: false,
      defaultValue: generateObjectId,
    },

    question: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },

    answer: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },

    category: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    section: {
      type: DataTypes.ENUM(
        "Before you book",
        "Before your trip",
        "During your trip"
      ),
      allowNull: false,
    },

    order: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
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

module.exports = Faq;