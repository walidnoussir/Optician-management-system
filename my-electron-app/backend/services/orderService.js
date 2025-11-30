import Order from "../models/Order.js";
import Product from "../models/Product.js";

export const getAllOrders = async (query = {}) => {
  const { clientId, paymentStatus, page = 1, limit = 10 } = query;
  const skip = (page - 1) * limit;

  let filter = {};
  if (clientId) {
    filter.clientId = clientId;
  }
  if (paymentStatus) {
    filter.paymentStatus = paymentStatus;
  }

  const orders = await Order.find(filter)
    .populate("clientId")
    .populate("prescriptionId")
    .populate("products.productId")
    .skip(skip)
    .limit(parseInt(limit))
    .sort({ dateCreated: -1 });

  const total = await Order.countDocuments(filter);

  return {
    orders,
    total,
    page: parseInt(page),
    pages: Math.ceil(total / limit),
  };
};

export const getOrderById = async (id) => {
  const order = await Order.findById(id)
    .populate("clientId")
    .populate("prescriptionId")
    .populate("products.productId");
  if (!order) {
    throw new Error("Order not found");
  }
  return order;
};

export const createOrder = async (data) => {
  // Calculate total price
  let totalPrice = 0;
  for (const item of data.products) {
    const product = await Product.findById(item.productId);
    if (!product) {
      throw new Error(`Product ${item.productId} not found`);
    }
    if (product.quantity < item.quantity) {
      throw new Error(`Insufficient quantity for product ${product.name}`);
    }
    totalPrice += product.price * item.quantity;
  }

  // Update product quantities
  for (const item of data.products) {
    await Product.findByIdAndUpdate(item.productId, {
      $inc: { quantity: -item.quantity },
    });
  }

  const order = new Order({
    ...data,
    totalPrice,
  });

  return await order.save();
};

export const updateOrder = async (id, data) => {
  const order = await Order.findById(id);
  if (!order) {
    throw new Error("Order not found");
  }

  // If products are being updated, recalculate total
  if (data.products) {
    let totalPrice = 0;
    for (const item of data.products) {
      const product = await Product.findById(item.productId);
      if (!product) {
        throw new Error(`Product ${item.productId} not found`);
      }
      totalPrice += product.price * item.quantity;
    }
    data.totalPrice = totalPrice;
  }

  const updatedOrder = await Order.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });

  return updatedOrder;
};

export const deleteOrder = async (id) => {
  const order = await Order.findByIdAndDelete(id);
  if (!order) {
    throw new Error("Order not found");
  }

  // Restore product quantities
  for (const item of order.products) {
    await Product.findByIdAndUpdate(item.productId, {
      $inc: { quantity: item.quantity },
    });
  }

  return order;
};
