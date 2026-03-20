const Activity = require('../models/activityModel');
const City = require('../models/cityModel');

const createActivity = async (req, res) => {
  try {
    const activity = await Activity.create(req.body);
    const populatedActivity = await Activity.findByPk(activity._id, {
      include: [{ model: City, as: 'placesDetails', attributes: ['_id', 'cityname'] }],
    });
    const data = populatedActivity.toJSON();
    data.places = data.placesDetails;
    delete data.placesDetails;
    res.status(201).json({ success: true, data });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const getActivitiesByPlaces = async (req, res) => {
  try {
    const activities = await Activity.findAll({
      where: { places: req.params.places },
      include: [{ model: City, as: 'placesDetails', attributes: ['_id', 'cityname'] }],
      order: [['createdAt', 'DESC']],
    });
    const data = activities.map((item) => {
      const row = item.toJSON();
      row.places = row.placesDetails;
      delete row.placesDetails;
      return row;
    });
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getAllActivities = async (req, res) => {
  try {
    const activities = await Activity.findAll({
      include: [{ model: City, as: 'placesDetails', attributes: ['_id', 'cityname'] }],
      order: [['createdAt', 'DESC']],
    });
    const data = activities.map((item) => {
      const row = item.toJSON();
      row.places = row.placesDetails;
      delete row.placesDetails;
      return row;
    });
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateActivity = async (req, res) => {
  try {
    const activity = await Activity.findByPk(req.params.id);
    if (!activity) return res.status(404).json({ success: false, message: 'Activity not found' });
    await activity.update(req.body);
    const updated = await Activity.findByPk(req.params.id, { include: [{ model: City, as: 'placesDetails', attributes: ['_id', 'cityname'] }] });
    const data = updated.toJSON();
    data.places = data.placesDetails;
    delete data.placesDetails;
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const deleteActivity = async (req, res) => {
  try {
    const deleted = await Activity.findByPk(req.params.id);
    if (!deleted) return res.status(404).json({ success: false, message: 'Activity not found' });
    await deleted.destroy();
    res.status(200).json({ success: true, message: 'Activity deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { createActivity, getActivitiesByPlaces, getAllActivities, updateActivity, deleteActivity };
