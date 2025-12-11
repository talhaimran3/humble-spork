import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { FilterProvider } from "./context/FilterContext.jsx";
import AdminLayout from "./pages/AdminPage/AdminLayout.jsx";

import Navbar from "./components/Navbar";

import Accessories from "./pages/mainpages/Accessories";
import ComputerandLaptop from "./pages/mainpages/CategoryPages/Computer&Laptop.jsx";
import Headphones from "./pages/mainpages/CategoryPages/Headphones";
import Home from "./pages/mainpages/Home";
import NewArrivals from "./pages/mainpages/NewArrivals";
import AdminPage from "./pages/adminPages/AdminPage";
import OnSale from "./pages/mainpages/OnSale";
import Smartwatch from "./pages/mainpages/CategoryPages/Smartwatch";
import SingleProductPage from "./pages/otherPages/SingleProductPage";
import AboutUs from "./pages/mainpages/Social/AboutUs";
import ContactUs from "./pages/mainpages/Social/ContactUs";
import AddNewProduct from "./pages/otherPages/AddNewProduct";
import VideoGames from "./pages/mainpages/CategoryPages/VideoGames";
import Practice from "./pages/mainpages/practice";
import Register from "./pages/authpages/Register";
import Login from "./pages/authpages/Login.jsx";
import AdminProductPage from "./pages/adminPages/Product.jsx";
import Category from "./pages/adminPages/Category.jsx";
import ProductListPage from "./pages/ProductListPage/ProductList.jsx";

import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <>
      <Navbar />
       <Outlet />
       {/* // so outlet will work as children as PASSING CHILDREN DONT work with react-router-dom thats why it was not working so we will use outlet tag from react-router-dom which replaces itself with each page like below : 
            {/* <Navbar />
            <Home /> same for the others as well  */}
    </>
  );
};

function App() {
  return (
    <div className="App">
      <AuthProvider>
        <FilterProvider>
          <Router>
            <Routes>
              {/* Routes that include navbar */}
              <Route element={<MainLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/accessories" element={<Accessories />} />
                <Route
                  path="/computer&laptop"
                  element={<ComputerandLaptop />}
                />
                <Route path="/headphones" element={<Headphones />} />
                <Route path="/newarrivals" element={<NewArrivals />} />
                <Route path="/onsale" element={<OnSale />} />
                <Route path="/watches" element={<Smartwatch />} />
                <Route path="/videogames" element={<VideoGames />} />
                <Route path="/practice" element={<Practice />} />
                <Route path="/allproducts" element={<ProductListPage />} />

                {/* Product Detail */}
                <Route
                  path="/:productname/:id"
                  element={<SingleProductPage />}
                />

                {/* Social */}
                <Route path="/aboutus" element={<AboutUs />} />
                <Route path="/contactus" element={<ContactUs />} />

                {/* Auth */}
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />

                {/* Admin-related but still with navbar */}
                <Route path="/addproduct" element={<AddNewProduct />} />
                <Route path="/category" element={<Category />} />
                <Route path="/adminproducts" element={<AdminProductPage />} />
                <Route path="/admin" element={<AdminPage />} />
              </Route>

              {/* Admin Dashboard without Navbar */}
              <Route path="/admindashboard/*" element={<AdminLayout />} />

              {/* Not Found */}
              <Route
                path="*"
                element={
                  <div style={{ padding: "2rem", textAlign: "center" }}>
                    Page not found
                  </div>
                }
              />
            </Routes>
          </Router>
        </FilterProvider>
      </AuthProvider>
    </div>
  );
}

export default App;
