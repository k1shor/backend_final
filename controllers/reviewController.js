const Review = require('../models/reviewModel');
const User = require('../models/userModel');
const Destination = require('../models/destinationModel');

exports.postReview = async (req, res) => {
  try {
    const { rating, comment, user, destination, guide } = req.body;
    const imagePaths = req.files ? req.files.map((file) => file.filename) : [];
    const review = await Review.create({ rating, comment, user, destination, guide, images: imagePaths });
    res.status(201).json({ success: true, data: review });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.findAll({
      include: [
        { model: User, as: 'userDetails', attributes: ['username', 'image'] },
        { model: Destination, as: 'destinationDetails', attributes: ['title'] },
        { model: User, as: 'guideDetails', attributes: ['username'], required: false },
      ],
      order: [['createdAt', 'DESC']],
    });
    res.status(200).json({ success: true, data: reviews });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateReview = async (req, res) => {
  try {
    const review = await Review.findByPk(req.params.id);
    if (!review) return res.status(404).json({ success: false, message: 'Review not found' });
    const updateData = { ...req.body };
    if (updateData.rating) updateData.rating = Number(updateData.rating);
    if (req.files && req.files.length > 0) updateData.images = req.files.map((file) => file.filename);
    await review.update(updateData);
    res.status(200).json({ success: true, data: review });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteReview = async (req, res) => {
  try {
    const review = await Review.findByPk(req.params.id);
    if (!review) return res.status(404).json({ success: false, message: 'Review not found' });
    await review.destroy();
    res.status(200).json({ success: true, message: 'Review deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
