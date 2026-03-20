const { sequelize } = require("../db/connection");

const User = require("./userModel");
const Token = require("./tokenModel");
const Destination = require("./destinationModel");
const Booking = require("./bookingModel");
const Review = require("./reviewModel");
const Faq = require("./faqModel");
const City = require("./cityModel");
const Activity = require("./activityModel");
const CustomTour = require("./customTourModel");

/* Associations */

User.hasMany(Token, { foreignKey: 'user', sourceKey: '_id', as: 'tokens' });
Token.belongsTo(User, { foreignKey: 'user', targetKey: '_id', as: 'userDetails' });
City.hasMany(Activity, { foreignKey: 'places', sourceKey: '_id', as: 'activities' });
Activity.belongsTo(City, { foreignKey: 'places', targetKey: '_id', as: 'placesDetails' });
User.hasMany(Booking, { foreignKey: 'userId', sourceKey: '_id', as: 'bookings' });
Booking.belongsTo(User, { foreignKey: 'userId', targetKey: '_id', as: 'userDetails' });
Destination.hasMany(Booking, { foreignKey: 'destinationId', sourceKey: '_id', as: 'bookings' });
Booking.belongsTo(Destination, { foreignKey: 'destinationId', targetKey: '_id', as: 'destinationDetails' });
Booking.belongsTo(User, { foreignKey: 'guideId', targetKey: '_id', as: 'guideDetails' });
Booking.belongsTo(User, { foreignKey: 'porterId', targetKey: '_id', as: 'porterDetails' });
Destination.hasMany(Review, { foreignKey: 'destination', sourceKey: '_id', as: 'reviews' });
Review.belongsTo(Destination, { foreignKey: 'destination', targetKey: '_id', as: 'destinationDetails' });
Review.belongsTo(User, { foreignKey: 'user', targetKey: '_id', as: 'userDetails' });
Review.belongsTo(User, { foreignKey: 'guide', targetKey: '_id', as: 'guideDetails' });
CustomTour.belongsTo(User, { foreignKey: 'userId', targetKey: '_id', as: 'userDetails' });
CustomTour.belongsTo(User, { foreignKey: 'guideId', targetKey: '_id', as: 'guideDetails' });

module.exports = {
  sequelize,
  User,
  Token,
  Destination,
  Booking,
  Review,
  Faq,
  City,
  Activity,
  CustomTour
};