const Booking = require('../models/bookingModel');
const Destination = require('../models/destinationModel');
const CustomTour = require('../models/customTourModel');
const User = require('../models/userModel');
const crypto = require('crypto');

exports.createBooking = async (req, res) => {
  try {
    const { destinationId, travelerCount, totalPrice, hasGuide, hasPorter, guideCost, porterCost, guideId, porterId, bookingDate } = req.body;
    const savedBooking = await Booking.create({
      userId: req.user._id,
      destinationId,
      travelerCount,
      totalPrice,
      hasGuide: hasGuide || false,
      hasPorter: hasPorter || false,
      guideCost: guideCost || 0,
      porterCost: porterCost || 0,
      guideId: hasGuide ? guideId : null,
      porterId: hasPorter ? porterId : null,
      bookingDate,
      status: 'pending',
    });
    res.status(201).json({ success: true, data: savedBooking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.adminCreateBooking = async (req, res) => {
  try {
    const { userId, destinationId, travelerCount, totalPrice, hasGuide, hasPorter, guideCost, porterCost, guideId, porterId, bookingDate, status } = req.body;
    const savedBooking = await Booking.create({
      userId, destinationId, travelerCount, totalPrice, hasGuide, hasPorter, guideCost, porterCost,
      guideId: hasGuide ? guideId : null, porterId: hasPorter ? porterId : null,
      bookingDate, status: status || 'confirmed', paymentMethod: 'esewa',
    });
    res.status(201).json({ success: true, data: savedBooking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAllBookings = async (req, res) => {
  try {
    let query = {};
    if (req.user.role === 2) query = { guideId: req.user._id };
    else if (req.user.role === 3) query = { porterId: req.user._id };
    else if (req.user.role !== 1) query = { userId: req.user._id };
    const bookings = await Booking.findAll({
      where: query,
      include: [
        { model: User, as: 'userDetails', attributes: ['username', 'email'] },
        { model: Destination, as: 'destinationDetails', attributes: ['title', 'price', 'location'] },
        { model: User, as: 'guideDetails', attributes: ['username', 'image'], required: false },
        { model: User, as: 'porterDetails', attributes: ['username', 'image', 'maxWeight'], required: false },
      ],
      order: [['createdAt', 'DESC']],
    });
    const data = bookings.map((booking) => {
      const row = booking.toJSON();
      row.userId = row.userDetails || row.userId;
      row.destinationId = row.destinationDetails || row.destinationId;
      row.guideId = row.guideDetails || row.guideId;
      row.porterId = row.porterDetails || row.porterId;
      delete row.userDetails; delete row.destinationDetails; delete row.guideDetails; delete row.porterDetails;
      return row;
    });
    res.status(200).json({ success: true, count: data.length, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateBookingStatus = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    booking.status = req.body.status;
    await booking.save();
    res.status(200).json({ success: true, message: `Status updated to ${req.body.status}`, data: booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    await booking.destroy();
    res.status(200).json({ success: true, message: 'Booking deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.initiateEsewaPayment = async (req, res) => {
  try {
    const { bookingId, amount } = req.body;
    if (!bookingId || !amount) return res.status(400).json({ success: false, message: 'Booking ID and Amount are required' });
    const secretKey = '8gBm/:&EnhH.1/q';
    const productCode = 'EPAYTEST';
    const cleanAmount = String(Math.round(amount));
    const transactionUuid = `${bookingId}-${Date.now()}`;
    const message = `total_amount=${cleanAmount},transaction_uuid=${transactionUuid},product_code=${productCode}`;
    const signature = crypto.createHmac('sha256', secretKey).update(message).digest('base64');
    res.status(200).json({ success: true, signature, product_code: productCode, transaction_uuid: transactionUuid });
  } catch (error) {
    console.error('Esewa Initiation Error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.verifyEsewaPayment = async (req, res) => {
  try {
    const { data } = req.query;
    if (!data) return res.redirect(`${process.env.FRONTEND_URL}/profile?payment=failed`);
    const decodedData = JSON.parse(Buffer.from(data, 'base64').toString('utf-8'));
    const { transaction_uuid, status } = decodedData;
    if (status === 'COMPLETE') {
      const bookingId = transaction_uuid.split('-')[0];
      let order = await Booking.findByPk(bookingId);
      if (!order) order = await CustomTour.findByPk(bookingId);
      if (order) {
        order.status = 'confirmed';
        order.paymentMethod = 'esewa';
        await order.save();
        return res.redirect(`${process.env.FRONTEND_URL}/profile?payment=success`);
      }
    }
    res.redirect(`${process.env.FRONTEND_URL}/profile?payment=failed`);
  } catch (error) {
    console.error('Verification Error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.cancelAndRefund = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    if (['refunded', 'cancelled', 'completed'].includes(booking.status)) {
      return res.status(400).json({ success: false, message: `Cannot refund a booking that is already ${booking.status}` });
    }
    if (booking.status === 'confirmed') {
      const cancellationFeePercent = 20;
      const deduction = (booking.totalPrice * cancellationFeePercent) / 100;
      const refundAmount = booking.totalPrice - deduction;
      booking.status = 'refunded';
      booking.refundAmount = refundAmount;
      await booking.save();
      return res.status(200).json({ success: true, message: `Refund Processed: 20% (NPR ${deduction}) fee deducted.`, data: { refundAmount, status: booking.status } });
    }
    booking.status = 'cancelled';
    await booking.save();
    res.status(200).json({ success: true, message: 'Unpaid booking cancelled successfully.', data: booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
