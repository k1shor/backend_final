const { Op, fn, col, where } = require('sequelize');
const City = require('../models/cityModel');

const addCity = async (req, res) => {
  try {
    const { cityname } = req.body;
    if (!cityname) return res.status(400).json({ success: false, message: 'City name is required' });
    const cityExists = await City.findOne({ where: where(fn('lower', col('cityname')), cityname.toLowerCase()) });
    if (cityExists) return res.status(400).json({ success: false, message: 'City already exists' });
    const newCity = await City.create({ cityname });
    res.status(201).json({ success: true, data: newCity });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getAllCities = async (req, res) => {
  try {
    const cities = await City.findAll({ order: [['cityname', 'ASC']] });
    res.status(200).json({ success: true, data: cities });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateCity = async (req, res) => {
  try {
    const city = await City.findByPk(req.params.id);
    if (!city) return res.status(404).json({ success: false, message: 'City not found' });
    await city.update({ cityname: req.body.cityname });
    res.status(200).json({ success: true, data: city });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const deleteCity = async (req, res) => {
  try {
    const city = await City.findByPk(req.params.id);
    if (!city) return res.status(404).json({ success: false, message: 'City not found' });
    await city.destroy();
    res.status(200).json({ success: true, message: 'City deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { addCity, getAllCities, updateCity, deleteCity };
