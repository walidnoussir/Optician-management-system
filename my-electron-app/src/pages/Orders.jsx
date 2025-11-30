import { useState, useEffect } from "react";
import {
  orderAPI,
  clientAPI,
  productAPI,
  prescriptionAPI,
} from "../services/api";
import { generatePDF } from "../utils/pdfGenerator";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [clients, setClients] = useState([]);
  const [products, setProducts] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [editingOrder, setEditingOrder] = useState(null);
  const [formData, setFormData] = useState({
    clientId: "",
    products: [{ productId: "", quantity: 1 }],
    prescriptionId: "",
    paymentStatus: "pending",
  });

  useEffect(() => {
    fetchOrders();
    fetchClients();
    fetchProducts();
    fetchPrescriptions();
  }, [page]);

  const fetchClients = async () => {
    try {
      const response = await clientAPI.getAll({ limit: 1000 });
      setClients(response.data.clients || []);
    } catch (error) {
      console.error("Error fetching clients:", error);
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await productAPI.getAll({ limit: 1000 });
      setProducts(response.data.products || []);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const fetchPrescriptions = async () => {
    try {
      const response = await prescriptionAPI.getAll({ limit: 1000 });
      setPrescriptions(response.data.prescriptions || []);
    } catch (error) {
      console.error("Error fetching prescriptions:", error);
    }
  };

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = await orderAPI.getAll({ page, limit: 10 });
      setOrders(response.data.orders || []);
      setTotal(response.data.total || 0);
    } catch (error) {
      console.error("Error fetching orders:", error);
      alert("Error fetching orders");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = {
        ...formData,
        products: formData.products.filter((p) => p.productId),
        prescriptionId: formData.prescriptionId || undefined,
      };
      if (editingOrder) {
        await orderAPI.update(editingOrder._id, data);
      } else {
        await orderAPI.create(data);
      }
      setShowModal(false);
      setEditingOrder(null);
      fetchOrders();
    } catch (error) {
      alert(error.response?.data?.message || "Error saving order");
    }
  };

  const handleEdit = (order) => {
    setEditingOrder(order);
    setFormData({
      clientId: order.clientId._id || order.clientId,
      products: order.products.map((p) => ({
        productId: p.productId._id || p.productId,
        quantity: p.quantity,
      })),
      prescriptionId: order.prescriptionId?._id || order.prescriptionId || "",
      paymentStatus: order.paymentStatus,
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this order?")) {
      try {
        await orderAPI.delete(id);
        fetchOrders();
      } catch (error) {
        alert("Error deleting order");
      }
    }
  };

  const handlePrintPDF = async (order) => {
    try {
      const client = order.clientId;
      await generatePDF(client, order);
    } catch (error) {
      alert("Error generating PDF");
    }
  };

  const addProductRow = () => {
    setFormData({
      ...formData,
      products: [...formData.products, { productId: "", quantity: 1 }],
    });
  };

  const removeProductRow = (index) => {
    setFormData({
      ...formData,
      products: formData.products.filter((_, i) => i !== index),
    });
  };

  const updateProduct = (index, field, value) => {
    const newProducts = [...formData.products];
    newProducts[index][field] = value;
    setFormData({ ...formData, products: newProducts });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Orders</h1>
        <button
          onClick={() => {
            setEditingOrder(null);
            setFormData({
              clientId: "",
              products: [{ productId: "", quantity: 1 }],
              prescriptionId: "",
              paymentStatus: "pending",
            });
            setShowModal(true);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          + Add Order
        </button>
      </div>

      {loading ? (
        <div className="text-center py-8">Loading...</div>
      ) : (
        <>
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Client
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Total
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {order.clientId?.fullName || "N/A"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      ${order.totalPrice.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 py-1 rounded text-xs ${
                          order.paymentStatus === "paid"
                            ? "bg-green-100 text-green-800"
                            : order.paymentStatus === "pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {order.paymentStatus.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {new Date(order.dateCreated).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap space-x-2">
                      <button
                        onClick={() => handleEdit(order)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(order._id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        Delete
                      </button>
                      <button
                        onClick={() => handlePrintPDF(order)}
                        className="text-green-600 hover:text-green-800"
                      >
                        Print PDF
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex justify-between items-center">
            <p className="text-gray-600">
              Showing {(page - 1) * 10 + 1} to {Math.min(page * 10, total)} of{" "}
              {total} orders
            </p>
            <div className="space-x-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-4 py-2 border rounded-lg disabled:opacity-50"
              >
                Previous
              </button>
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={page * 10 >= total}
                className="px-4 py-2 border rounded-lg disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
          <div className="bg-white p-6 rounded-lg w-full max-w-2xl my-8">
            <h2 className="text-2xl font-bold mb-4">
              {editingOrder ? "Edit Order" : "Add Order"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Client</label>
                <select
                  required
                  value={formData.clientId}
                  onChange={(e) =>
                    setFormData({ ...formData, clientId: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg"
                >
                  <option value="">Select Client</option>
                  {clients.map((client) => (
                    <option key={client._id} value={client._id}>
                      {client.fullName}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Prescription (Optional)
                </label>
                <select
                  value={formData.prescriptionId}
                  onChange={(e) =>
                    setFormData({ ...formData, prescriptionId: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg"
                >
                  <option value="">No Prescription</option>
                  {prescriptions.map((prescription) => (
                    <option key={prescription._id} value={prescription._id}>
                      {prescription.clientId?.fullName} -{" "}
                      {prescription.doctorName}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-medium">Products</label>
                  <button
                    type="button"
                    onClick={addProductRow}
                    className="text-blue-600 text-sm"
                  >
                    + Add Product
                  </button>
                </div>
                {formData.products.map((product, index) => (
                  <div key={index} className="flex space-x-2 mb-2">
                    <select
                      required
                      value={product.productId}
                      onChange={(e) =>
                        updateProduct(index, "productId", e.target.value)
                      }
                      className="flex-1 px-3 py-2 border rounded-lg"
                    >
                      <option value="">Select Product</option>
                      {products.map((p) => (
                        <option key={p._id} value={p._id}>
                          {p.name} - ${p.price} (Qty: {p.quantity})
                        </option>
                      ))}
                    </select>
                    <input
                      type="number"
                      min="1"
                      required
                      value={product.quantity}
                      onChange={(e) =>
                        updateProduct(
                          index,
                          "quantity",
                          parseInt(e.target.value)
                        )
                      }
                      className="w-24 px-3 py-2 border rounded-lg"
                      placeholder="Qty"
                    />
                    {formData.products.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeProductRow(index)}
                        className="text-red-600 px-2"
                      >
                        ×
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Payment Status
                </label>
                <select
                  value={formData.paymentStatus}
                  onChange={(e) =>
                    setFormData({ ...formData, paymentStatus: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg"
                >
                  <option value="pending">Pending</option>
                  <option value="paid">Paid</option>
                  <option value="unpaid">Unpaid</option>
                </select>
              </div>

              <div className="flex space-x-2">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setEditingOrder(null);
                  }}
                  className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;
