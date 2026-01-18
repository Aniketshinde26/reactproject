import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../axiosInstance";

const Dashboard = ({ socket }) => {
  const [message, setMessage] = useState("");
  const [activeTab, setActiveTab] = useState("overview");
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [newCategory, setNewCategory] = useState("");
  const [newProduct, setNewProduct] = useState("");
  const [newProductPrice, setNewProductPrice] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  // States for editing
  const [editingCategory, setEditingCategory] = useState(null);
  const [editingCategoryName, setEditingCategoryName] = useState("");

  const [editingProduct, setEditingProduct] = useState(null);
  const [editingProductName, setEditingProductName] = useState("");
  const [editingProductPrice, setEditingProductPrice] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, []);

  useEffect(() => {
    if (activeTab === "overview" || activeTab === "products" || activeTab === "categories") {
      fetchCategories();
      fetchProducts();
    }
  }, [activeTab]);

  useEffect(() => {
    if (!socket) return;

    const userId = localStorage.getItem("userId");
    if (userId) {
      socket.on("receiveNotification", (data) => {
        console.log("Received notification:", data);
        setMessage(data);
      });
    }

    return () => {
      socket.off("receiveNotification");
    };
  }, [socket]);

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    alert("Logged out successfully!");
    navigate("/login");
  };

  const fetchCategories = async () => {
    try {
      const token = localStorage.getItem("accessToken");
      const response = await axiosInstance.get("http://localhost:5000/categories", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCategories(response.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem("accessToken");
      const response = await axiosInstance.get("http://localhost:5000/products", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(response.data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const addCategory = async () => {
    try {
      const token = localStorage.getItem("accessToken");
      await axiosInstance.post("http://localhost:5000/categories", { name: newCategory }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNewCategory("");
      fetchCategories();
    } catch (error) {
      console.error("Error adding category:", error);
    }
  };

  const updateCategory = async (categoryId) => {
    if (!editingCategoryName.trim()) return alert("Category name cannot be empty!");
    try {
      const token = localStorage.getItem("accessToken");
      await axiosInstance.put(`http://localhost:5000/categories/${categoryId}`, { name: editingCategoryName }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEditingCategory(null);
      setEditingCategoryName("");
      fetchCategories();
    } catch (error) {
      console.error("Error updating category:", error);
    }
  };

  const deleteCategory = async (categoryId) => {
    const productsInCategory = products.filter((product) => product.categoryId === categoryId);

    if (productsInCategory.length > 0) {
      alert("You cannot delete this category because it still has products associated with it. Please delete those products first.");
      return;
    }

    try {
      const token = localStorage.getItem("accessToken");
      await axiosInstance.delete(`http://localhost:5000/categories/${categoryId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchCategories();
    } catch (error) {
      console.error("Error deleting category:", error);
    }
  };

  const addProduct = async () => {
    try {
      const token = localStorage.getItem("accessToken");

      if (!newProduct || !newProductPrice || !selectedCategory) {
        alert("Please enter a product name, a price, and select a category.");
        return;
      }

      const productData = {
        name: newProduct,
        price: parseFloat(newProductPrice),
        categoryId: selectedCategory,
      };

      await axiosInstance.post("http://localhost:5000/products", productData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setNewProduct("");
      setNewProductPrice("");
      setSelectedCategory("");
      fetchProducts();
    } catch (error) {
      console.error("Error adding product:", error.response?.data || error.message);
      alert("Failed to add product. Check console for details.");
    }
  };

  const updateProduct = async (productId) => {
    if (!editingProductName.trim() || !editingProductPrice) return alert("Please fill in all fields!");
    try {
      const token = localStorage.getItem("accessToken");
      await axiosInstance.put(`http://localhost:5000/products/${productId}`, {
        name: editingProductName,
        price: parseFloat(editingProductPrice),
      }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEditingProduct(null);
      setEditingProductName("");
      setEditingProductPrice("");
      fetchProducts();
    } catch (error) {
      console.error("Error updating product:", error);
    }
  };

  const deleteProduct = async (id) => {
    try {
      const token = localStorage.getItem("accessToken");
      await axiosInstance.delete(`http://localhost:5000/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchProducts();
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 p-6">
      <div className="max-w-6xl mx-auto bg-gray-800 shadow-lg rounded-lg p-10">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <button onClick={handleLogout} className="bg-red-600 px-4 py-2 rounded-md hover:bg-red-700">Logout</button>
        </div>

        <div className="flex space-x-4 border-b border-gray-600 pb-6">
          {["Overview", "Products", "Categories"].map((tab) => (
            <button
              key={tab.toLowerCase()}
              onClick={() => setActiveTab(tab.toLowerCase())}
              className={`px-20 py-4 text-lg font-semibold rounded-md transition-all duration-200 ${
                activeTab === tab.toLowerCase() ? "bg-gray-700 text-white" : "bg-gray-600 hover:bg-gray-700"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="mt-7">
          {activeTab === "overview" && (
            <div>
              <h2 className="text-2xl font-semibold mb-4">Overview</h2>
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="bg-gray-700 p-5 rounded-md">
                  <h3 className="text-xl font-bold">Total Categories</h3>
                  <p className="text-3xl font-semibold">{categories.length}</p>
                </div>
                <div className="bg-gray-700 p-5 rounded-md">
                  <h3 className="text-xl font-bold">Total Products</h3>
                  <p className="text-3xl font-semibold">{products.length}</p>
                </div>
              </div>
              <div className="mt-6">
                <h3 className="text-xl font-semibold">Categories:</h3>
                <ul className="list-disc pl-5">
                  {categories.map((category) => (
                    <li key={category.id} className="text-lg">{category.name}</li>
                  ))}
                </ul>
              </div>
              <div className="mt-6">
                <h3 className="text-xl font-semibold">Products:</h3>
                <ul className="list-disc pl-5">
                  {products.map((product) => (
                    <li key={product.id} className="text-lg">
                      {product.name} - ₹{product.price}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === "categories" && (
            <div>
              <h2 className="text-2xl font-semibold mb-4">Category Management</h2>
              <input value={newCategory} onChange={(e) => setNewCategory(e.target.value)} placeholder="New Category" className="p-2 rounded-md" />
              <button onClick={addCategory} className="ml-2 bg-green-600 px-4 py-2 rounded-md hover:bg-green-700">Add</button>
              <ul>
  {categories.map((category) => (
    <li key={category.id} className="flex justify-between items-center p-2 mt-2 bg-gray-700 rounded-md">
      {editingCategory === category.id ? (
        <>
          <input value={editingCategoryName} onChange={(e) => setEditingCategoryName(e.target.value)} className="p-1 rounded"/>
          <button onClick={() => updateCategory(category.id)} className="bg-blue-600 px-3 py-1 rounded">Save</button>
        </>
      ) : (
        <>
          <span>{category.name}</span>
          <div className="flex space-x-2">
            <button onClick={() => { setEditingCategory(category.id); setEditingCategoryName(category.name); }} className="bg-yellow-500 px-3 py-1 rounded">
              Edit
            </button>
            <button onClick={() => deleteCategory(category.id)} className="bg-red-500 px-3 py-1 rounded-md hover:bg-red-600">
              Delete
            </button>
          </div>
        </>
      )}
    </li>
  ))}
</ul>

            </div>
          )}

          {activeTab === "products" && (
            <div>
              <h2 className="text-2xl font-semibold mb-4">Product Management</h2>
              <div className="flex space-x-2 mb-4">
                <input value={newProduct} onChange={(e) => setNewProduct(e.target.value)} placeholder="New Product" className="p-2 rounded-md w-full" />
                <input type="number" value={newProductPrice} onChange={(e) => setNewProductPrice(e.target.value)} placeholder="Price" className="p-2 rounded-md w-1/4" />
                <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className="p-2 rounded-md w-1/3">
                  <option value="">Select Category</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>{category.name}</option>
                  ))}
                </select>
                <button onClick={addProduct} className="bg-green-600 px-4 py-2 rounded-md hover:bg-green-700">Add</button>
              </div>
              <ul>
  {products.map((product) => (
    <li key={product.id} className="flex justify-between items-center p-2 mt-2 bg-gray-700 rounded-md">
      {editingProduct === product.id ? (
        <>
          <input value={editingProductName} onChange={(e) => setEditingProductName(e.target.value)} className="p-1 rounded w-1/3" />
          <input type="number" value={editingProductPrice} onChange={(e) => setEditingProductPrice(e.target.value)} className="p-1 rounded w-1/4" />
          <button onClick={() => updateProduct(product.id)} className="bg-blue-600 px-3 py-1 rounded">Save</button>
        </>
      ) : (
        <>
          <span>{product.name} - ₹{product.price}</span>
          <div className="flex space-x-2">
            <button onClick={() => { setEditingProduct(product.id); setEditingProductName(product.name); setEditingProductPrice(product.price); }} className="bg-yellow-500 px-3 py-1 rounded">
              Edit
            </button>
            <button onClick={() => deleteProduct(product.id)} className="bg-red-500 px-3 py-1 rounded-md hover:bg-red-600">
              Delete
            </button>
          </div>
        </>
      )}
    </li>
  ))}
</ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
