import { useEffect, useState } from "react";
import { clientAPI, orderAPI, productAPI, paymentAPI } from "../services/api";

const Dashboard = () => {
  const [stats, setStats] = useState({
    clients: 0,
    orders: 0,
    products: 0,
    revenue: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [clientsRes, ordersRes, productsRes, paymentsRes] =
          await Promise.all([
            clientAPI.getAll({ limit: 1 }),
            orderAPI.getAll({ limit: 1 }),
            productAPI.getAll({ limit: 1 }),
            paymentAPI.getAll({ limit: 1000 }),
          ]);

        const revenue =
          paymentsRes.data.payments?.reduce((sum, p) => sum + p.amount, 0) || 0;

        setStats({
          clients: clientsRes.data.total || 0,
          orders: ordersRes.data.total || 0,
          products: productsRes.data.total || 0,
          revenue,
        });
      } catch (error) {
        console.error("Error fetching stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Clients</p>
              <p className="text-3xl font-bold text-blue-600">
                {stats.clients}
              </p>
            </div>
            <div className="text-4xl">👥</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Orders</p>
              <p className="text-3xl font-bold text-green-600">
                {stats.orders}
              </p>
            </div>
            <div className="text-4xl">📦</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Products</p>
              <p className="text-3xl font-bold text-purple-600">
                {stats.products}
              </p>
            </div>
            <div className="text-4xl">🛍️</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Revenue</p>
              <p className="text-3xl font-bold text-yellow-600">
                ${stats.revenue.toFixed(2)}
              </p>
            </div>
            <div className="text-4xl">💳</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
