
import { Route, Routes } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import Electronics from "./pages/Electronics";
import Footer from "./Components/Footer";
import Hero from "./Components/Hero";
import KidsWear from "./pages/kidsWear";
import MenWear from "./pages/MenWear";
import Navbar from "./Components/Navbar";
import SecondNavbar from "./Components/SecondNavbar";
import Testimonial from "./Components/Testimonial";
import TopRated from "./Components/TopRated";
import TopSelling from "./Components/TopSelling";
import WinterOff from "./Components/WinterOff";

import CartPage from "./pages/CartPage";
import DetailsOffSearched from "./pages/DetailsOffSearched.jsx";
import ProtectedRoutes from "./Components/ProtectedRoutes.jsx";
import Login from "./pages/Login.jsx";

// Admin imports
import AdminLayout from "./Admin/AdminLeyout.jsx";
import Dashboard from "./Admin/Dashboard.jsx";
import Products from "./Admin/Products.jsx";
import Order from "./Admin/Order.jsx";
import Users from "./Admin/Users.jsx";
import AdminLogin from "./Admin/AdminLogin.jsx";
import AdminProtectedRoutes from "./Components/AdminProtectedRoutes.jsx";

import { products as initialProducts } from "./data/products";

function App() {
  const [popup, setPopup] = useState(false);

  // Popup
  useEffect(() => {
    if (popup) {
      const timer = setTimeout(() => {
        setPopup(false);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [popup]);

  // Products
  const [productsList, setProductsList] = useState(() => {
    const savedProducts = localStorage.getItem("shopsy-products");

    if (savedProducts) {
      try {
        return JSON.parse(savedProducts);
      } catch {
        return initialProducts;
      }
    }

    return initialProducts;
  });

  useEffect(() => {
    localStorage.setItem(
      "shopsy-products",
      JSON.stringify(productsList)
    );
  }, [productsList]);

  // Dark Mode
  const [darkMode, setDarkmode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  function toggleTheme() {
    setDarkmode((prev) => !prev);
  }

  // Cart
  const [cart, setCart] = useState([]);

  function handleCart(product) {
    setCart((prev) => {
      const existingProduct = prev.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });

    setPopup(true);
  }

  // Customer Authentication
  const [isLogin, setIsLogin] = useState(false);

  function handleLogin() {
    setIsLogin(true);
  }

  function handleLogout() {
    setIsLogin(false);
  }

  // Admin Authentication

  // Admin Authentication
  const [isAdminLogin, setIsAdminLogin] = useState(() => {
    return localStorage.getItem("shopsy-admin-login") === "true";
  });

  // Admin Login
  function handleAdminLogin(email, password) {
    const adminEmail = "admin@shopsy.com";
    const adminPassword = "Shopsy@2026";

    const enteredEmail = email.trim().toLowerCase();
    const enteredPassword = password.trim();

    if (
      enteredEmail === adminEmail &&
      enteredPassword === adminPassword
    ) {
      localStorage.setItem("shopsy-admin-login", "true");
      setIsAdminLogin(true);
      return true;
    }

    return false;
  }

  // Admin Logout
  function handleAdminLogout() {
    localStorage.removeItem("shopsy-admin-login");
    setIsAdminLogin(false);
  }


  // Admin Logout
  function handleAdminLogout() {
    localStorage.removeItem("shopsy-admin-login");
    setIsAdminLogin(false);
  }

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-[#F8F9FF] dark:bg-[#080D1B] transition-colors duration-300">

        <Navbar
          darkMode={darkMode}
          toggleTheme={toggleTheme}
          isLogin={isLogin}
          handleLogout={handleLogout}
          products={productsList}
        />

        <SecondNavbar />

        {/* Success Popup */}
        <AnimatePresence>
          {popup && (
            <motion.div
              initial={{ opacity: 0, y: -30, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 0.8 }}
              transition={{ duration: 0.3 }}
              className="fixed top-25 right-5 z-50 flex items-center gap-3 rounded-2xl border border-purple-100 dark:border-gray-700 bg-white dark:bg-[#1E293B] p-5 shadow-xl shadow-purple-500/10"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-purple-100 text-[#6D28D9] dark:bg-purple-900/40 dark:text-[#C084FC] text-xl font-bold">
                ✓
              </div>

              <div>
                <h2 className="font-bold text-gray-900 dark:text-white">
                  Successfully Added!
                </h2>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Product added to your cart.
                </p>
              </div>

              <button
                onClick={() => setPopup(false)}
                className="ml-3 text-gray-400 hover:text-[#6D28D9] transition"
              >
                ✕
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Routes */}
        <Routes>
          {/* Home */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <TopSelling />
                <TopRated />
                <WinterOff />
                <Testimonial />
                <Footer />
              </>
            }
          />

          <Route path="/topRated" element={<TopRated />} />

          {/* Shopping Pages */}
          <Route
            path="/kidsWear"
            element={
              <KidsWear
                handleCart={handleCart}
                isLogin={isLogin}
                products={productsList}
              />
            }
          />

          <Route
            path="/menWear"
            element={
              <MenWear
                handleCart={handleCart}
                isLogin={isLogin}
                products={productsList}
              />
            }
          />

          <Route
            path="/electronics"
            element={
              <Electronics
                handleCart={handleCart}
                isLogin={isLogin}
                products={productsList}
              />
            }
          />

          {/* Cart */}
          <Route
            path="/cartPage"
            element={
              <ProtectedRoutes isLogin={isLogin}>
                <CartPage cart={cart} setCart={setCart} />
              </ProtectedRoutes>
            }
          />

          {/* Product Details */}
          <Route
            path="/detailOffSearched/:id"
            element={
              <DetailsOffSearched
                handleCart={handleCart}
                products={productsList}
              />
            }
          />

          {/* Customer Login */}
          <Route
            path="/login"
            element={<Login handleLogin={handleLogin} />}
          />

          {/* Admin Login */}
          <Route
            path="/admin-login"
            element={
              <AdminLogin handleAdminLogin={handleAdminLogin} />
            }
          />

          {/* Protected Admin Routes */}
          <Route
            path="/admin"
            element={
              <AdminProtectedRoutes isAdminLogin={isAdminLogin}>
                <AdminLayout handleAdminLogout={handleAdminLogout} />
              </AdminProtectedRoutes>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="orders" element={<Order />} />
            <Route path="users" element={<Users />} />

            <Route
              path="products"
              element={
                <Products
                  products={productsList}
                  setProducts={setProductsList}
                />
              }
            />
          </Route>
        </Routes>
      </div>
    </div>
  );
}

export default App;
