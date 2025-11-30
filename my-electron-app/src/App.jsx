import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import Layout from "./components/Layout/Layout";
import Dashboard from "./pages/Dashboard";
import Clients from "./pages/Clients";
import Prescriptions from "./pages/Prescriptions";
import Products from "./pages/Products";
import Orders from "./pages/Orders";
import Payments from "./pages/Payments";

function App() {
  return (
    <AppProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/prescriptions" element={<Prescriptions />} />
            <Route path="/products" element={<Products />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/payments" element={<Payments />} />
          </Routes>
        </Layout>
      </Router>
    </AppProvider>
  );
}

export default App;
