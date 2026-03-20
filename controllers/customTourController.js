const CustomTour = require('../models/customTourModel');
const Activity = require('../models/activityModel');
const City = require('../models/cityModel');
const User = require('../models/userModel');

async function hydrateItinerary(itinerary = []) {
  const cityIds = [...new Set(itinerary.map((d) => d.destinationCity).filter(Boolean))];
  const activityIds = [...new Set(itinerary.flatMap((d) => [...(d.morning || []), ...(d.afternoon || []), ...(d.evening || [])]).filter(Boolean))];
  const cities = await City.findAll({ where: cityIds.length ? { _id: cityIds } : undefined });
  const activities = await Activity.findAll({ where: activityIds.length ? { _id: activityIds } : undefined });
  const cityMap = new Map(cities.map((c) => [c._id, c.toJSON()]));
  const activityMap = new Map(activities.map((a) => [a._id, a.toJSON()]));
  return itinerary.map((day) => ({
    ...day,
    destinationCity: cityMap.get(day.destinationCity) || day.destinationCity,
    morning: (day.morning || []).map((id) => activityMap.get(id) || id),
    afternoon: (day.afternoon || []).map((id) => activityMap.get(id) || id),
    evening: (day.evening || []).map((id) => activityMap.get(id) || id),
  }));
}

const createCustomTour = async (req, res) => {
  try {
    const { itinerary, travelerCount, guideId, guideCost } = req.body;
    if (!itinerary || itinerary.length === 0) return res.status(400).json({ success: false, message: 'Itinerary is required' });
    const activityIds = [];
    itinerary.forEach((day) => activityIds.push(...(day.morning || []), ...(day.afternoon || []), ...(day.evening || [])));
    const activities = await Activity.findAll({ where: { _id: activityIds } });
    const activityTotal = activities.reduce((sum, act) => sum + (Number(act.cost) || 0), 0);
    const totalDays = itinerary.length;
    const totalGuideFee = (guideCost || 0) * totalDays;
    const finalTotal = activityTotal * (travelerCount || 1) + totalGuideFee;
    const newTour = await CustomTour.create({ userId: req.user._id, itinerary, travelerCount, guideId, guideCost, totalPrice: finalTotal, status: 'pending' });
    res.status(201).json({ success: true, data: newTour });
  } catch (error) {
    console.error('Create Tour Error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const decorateTours = async (tours) => {
  const rows = [];
  for (const t of tours) {
    const row = t.toJSON();
    row.itinerary = await hydrateItinerary(row.itinerary || []);
    rows.push(row);
  }
  return rows;
};

const getUserCustomTours = async (req, res) => {
  try {
    const tours = await CustomTour.findAll({
      where: { userId: req.user._id },
      include: [{ model: User, as: 'guideDetails', attributes: ['username', 'email', 'image'], required: false }],
      order: [['createdAt', 'DESC']],
    });
    const data = await decorateTours(tours);
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getAllCustomTours = async (req, res) => {
  try {
    const tours = await CustomTour.findAll({
      include: [
        { model: User, as: 'userDetails', attributes: ['username', 'email'] },
        { model: User, as: 'guideDetails', attributes: ['username', 'email', 'image'], required: false },
      ],
      order: [['createdAt', 'DESC']],
    });
    const data = await decorateTours(tours);
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const deleteCustomTour = async (req, res) => {
  try {
    const deletedTour = await CustomTour.findByPk(req.params.id);
    if (!deletedTour) return res.status(404).json({ success: false, message: 'Tour not found' });
    await deletedTour.destroy();
    res.status(200).json({ success: true, message: 'Tour deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getGuideAssignments = async (req, res) => {
  try {
    const assignments = await CustomTour.findAll({
      where: { guideId: req.user._id },
      include: [{ model: User, as: 'userDetails', attributes: ['username', 'email', 'image'] }],
      order: [['createdAt', 'DESC']],
    });
    const data = await decorateTours(assignments);
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateCustomTourStatus = async (req, res) => {
  try {
    const tour = await CustomTour.findByPk(req.params.id);
    if (!tour) return res.status(404).json({ success: false, message: 'Custom tour not found' });
    await tour.update({ status: req.body.status });
    res.status(200).json({ success: true, message: `Tour marked as ${req.body.status}`, data: tour });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { createCustomTour, getUserCustomTours, getAllCustomTours, deleteCustomTour, getGuideAssignments, updateCustomTourStatus };
