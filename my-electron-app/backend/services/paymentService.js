import Payment from "../models/Payment.js";
import Order from "../models/Order.js";

export const getAllPayments = async (query = {}) => {
  const { orderId, page = 1, limit = 10 } = query;
  const skip = (page - 1) * limit;

  let filter = {};
  if (orderId) {
    filter.orderId = orderId;
  }

  const payments = await Payment.find(filter)
    .populate("orderId")
    .skip(skip)
    .limit(parseInt(limit))
    .sort({ datePaid: -1 });

  const total = await Payment.countDocuments(filter);

  return {
    payments,
    total,
    page: parseInt(page),
    pages: Math.ceil(total / limit),
  };
};

export const getPaymentById = async (id) => {
  const payment = await Payment.findById(id).populate("orderId");
  if (!payment) {
    throw new Error("Payment not found");
  }
  return payment;
};

export const createPayment = async (data) => {
  const order = await Order.findById(data.orderId);
  if (!order) {
    throw new Error("Order not found");
  }

  const payment = new Payment(data);
  const savedPayment = await payment.save();

  // Update order payment status
  const totalPaid = await Payment.aggregate([
    { $match: { orderId: order._id } },
    { $group: { _id: null, total: { $sum: "$amount" } } },
  ]);

  const paidAmount = totalPaid[0]?.total || 0;
  if (paidAmount >= order.totalPrice) {
    order.paymentStatus = "paid";
  } else if (paidAmount > 0) {
    order.paymentStatus = "pending";
  } else {
    order.paymentStatus = "unpaid";
  }

  await order.save();

  return savedPayment;
};

export const updatePayment = async (id, data) => {
  const payment = await Payment.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
  if (!payment) {
    throw new Error("Payment not found");
  }

  // Recalculate order payment status
  const order = await Order.findById(payment.orderId);
  if (order) {
    const totalPaid = await Payment.aggregate([
      { $match: { orderId: order._id } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    const paidAmount = totalPaid[0]?.total || 0;
    if (paidAmount >= order.totalPrice) {
      order.paymentStatus = "paid";
    } else if (paidAmount > 0) {
      order.paymentStatus = "pending";
    } else {
      order.paymentStatus = "unpaid";
    }
    await order.save();
  }

  return payment;
};

export const deletePayment = async (id) => {
  const payment = await Payment.findByIdAndDelete(id);
  if (!payment) {
    throw new Error("Payment not found");
  }

  // Recalculate order payment status
  const order = await Order.findById(payment.orderId);
  if (order) {
    const totalPaid = await Payment.aggregate([
      { $match: { orderId: order._id } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    const paidAmount = totalPaid[0]?.total || 0;
    if (paidAmount >= order.totalPrice) {
      order.paymentStatus = "paid";
    } else if (paidAmount > 0) {
      order.paymentStatus = "pending";
    } else {
      order.paymentStatus = "unpaid";
    }
    await order.save();
  }

  return payment;
};
