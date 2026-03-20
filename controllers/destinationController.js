const fs = require('fs');
const path = require('path');
const Destination = require('../models/destinationModel');
const Review = require('../models/reviewModel');
const User = require('../models/userModel');

exports.createDestination = async (req, res) => {
  try {
    const imagePaths = req.files ? req.files.map((file) => file.filename) : [];
    const itinerary = req.body.itinerary ? JSON.parse(req.body.itinerary) : [];
    const inclusions = req.body.inclusions ? JSON.parse(req.body.inclusions) : { included: [], notIncluded: [] };
    const availability = req.body.availability ? (Array.isArray(req.body.availability) ? req.body.availability : JSON.parse(req.body.availability)) : [];
    const newDestination = await Destination.create({
      ...req.body,
      price: Number(req.body.price),
      discount: Number(req.body.discount || 0),
      groupSize: Number(req.body.groupSize),
      images: imagePaths,
      itinerary,
      inclusions,
      availability,
      isBestSeller: String(req.body.isBestSeller) === 'true' || req.body.isBestSeller === true,
      isNewTrip: String(req.body.isNewTrip) === 'true' || req.body.isNewTrip === true,
      isPromo: String(req.body.isPromo) === 'true' || req.body.isPromo === true,
    });
    res.status(201).json({ success: true, data: newDestination });
  } catch (error) {
    console.error('Backend Error:', error);
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.getAllDestinations = async (req, res) => {
  try {
    const destinations = await Destination.findAll({ include: [{ model: Review, as: 'reviews', attributes: ['rating'] }], order: [['createdAt', 'DESC']] });
    const data = destinations.map((destination) => {
      const row = destination.toJSON();
      const ratings = row.reviews || [];
      row.averageRating = ratings.length ? ratings.reduce((sum, r) => sum + Number(r.rating || 0), 0) / ratings.length : null;
      row.totalReviews = ratings.length;
      return row;
    });
    res.status(200).json({ success: true, count: data.length, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getDestinationById = async (req, res) => {
  try {
    const destination = await Destination.findByPk(req.params.id, {
      include: [{ model: Review, as: 'reviews', include: [{ model: User, as: 'userDetails', attributes: ['username', 'image'] }], separate: true, order: [['createdAt', 'DESC']] }],
    });
    if (!destination) return res.status(404).json({ success: false, message: 'Not found' });
    const data = destination.toJSON();
    data.averageRating = data.reviews.length ? data.reviews.reduce((sum, r) => sum + Number(r.rating || 0), 0) / data.reviews.length : null;
    data.totalReviews = data.reviews.length;
    data.reviews = data.reviews.map((review) => ({
      comment: review.comment,
      rating: review.rating,
      createdAt: review.createdAt,
      images: review.images,
      userDetails: review.userDetails ? { username: review.userDetails.username, image: review.userDetails.image } : null,
    }));
    res.status(200).json({ success: true, data });
  } catch (error) {
    console.error('Aggregation Error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateDestination = async (req, res) => {
  try {
    const destination = await Destination.findByPk(req.params.id);
    if (!destination) return res.status(404).json({ message: 'Not found' });
    const updateData = { ...req.body };
    if (req.body.itinerary) updateData.itinerary = JSON.parse(req.body.itinerary);
    if (req.body.inclusions) updateData.inclusions = JSON.parse(req.body.inclusions);
    if (req.body.availability) updateData.availability = Array.isArray(req.body.availability) ? req.body.availability : JSON.parse(req.body.availability);
    if (req.files && req.files.length > 0) updateData.images = [...(destination.images || []), ...req.files.map((file) => file.filename)];
    if ('price' in updateData) updateData.price = Number(updateData.price);
    if ('discount' in updateData) updateData.discount = Number(updateData.discount || 0);
    if ('groupSize' in updateData) updateData.groupSize = Number(updateData.groupSize);
    await destination.update(updateData);
    res.status(200).json({ success: true, data: destination });
  } catch (error) {
    console.error('Update Error:', error);
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.deleteDestinationImage = async (req, res) => {
  try {
    const destination = await Destination.findByPk(req.params.id);
    if (!destination) return res.status(404).json({ success: false, message: 'Not found' });
    const images = (destination.images || []).filter((name) => name !== req.params.filename);
    await destination.update({ images });
    const filePath = path.join(__dirname, '../public/uploads', req.params.filename);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    res.status(200).json({ success: true, data: destination });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteDestination = async (req, res) => {
  try {
    const destination = await Destination.findByPk(req.params.id);
    if (!destination) return res.status(404).json({ success: false, message: 'Destination not found' });
    await destination.destroy();
    res.status(200).json({ success: true, message: 'Destination deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
