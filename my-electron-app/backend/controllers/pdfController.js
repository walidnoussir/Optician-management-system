import * as clientService from "../services/clientService.js";
import * as orderService from "../services/orderService.js";
import * as paymentService from "../services/paymentService.js";

export const generateClientSheet = async (req, res, next) => {
  try {
    const { clientId, orderId } = req.params;

    const client = await clientService.getClientById(clientId);
    let order = null;
    let payments = [];

    if (orderId) {
      order = await orderService.getOrderById(orderId);
      const paymentResult = await paymentService.getAllPayments({ orderId });
      payments = paymentResult.payments;
    }

    // Return data for frontend PDF generation
    res.json({
      success: true,
      data: {
        client,
        order,
        payments,
      },
    });
  } catch (error) {
    next(error);
  }
};
