import { createContext, useContext, useState, useEffect } from "react";
import { clientAPI, productAPI } from "../services/api";

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [clients, setClients] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchClients = async () => {
    try {
      const response = await clientAPI.getAll();
      setClients(response.data.clients || []);
    } catch (error) {
      console.error("Error fetching clients:", error);
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await productAPI.getAll();
      setProducts(response.data.products || []);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    fetchClients();
    fetchProducts();
  }, []);

  return (
    <AppContext.Provider
      value={{
        clients,
        products,
        loading,
        setLoading,
        fetchClients,
        fetchProducts,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
