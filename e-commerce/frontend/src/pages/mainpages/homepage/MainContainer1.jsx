//e-commerce/frontend/src/pages/homepage/MainContainer1.jsx
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { Link } from "react-router-dom";
import API from "../../../api.js";
// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";

import "../../../styles/MainContainer1.css";
import { useEffect, useState } from "react";

const MainContainer1 = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const featuredRes = await API.get(
          "/home/products/featuredproducts?featured=true&limit=4"
        );
        const newArrivalsRes = await API.get(
          "/home/products/newarrivals?sort=newest&limit=4"
        );
        console.log("featured response : ", featuredRes.data.products);
        console.log("new arrivals response : ", newArrivalsRes.data.products);

        setFeaturedProducts(featuredRes.data.products);
        setNewArrivals(newArrivalsRes.data.products);
      } catch (error) {
        console.error("Error fetching products for swiper:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const getSwiperParams = (products) => {
    const hasEnoughSlides = products.length >= 3;

    return {
      modules: [Pagination],
      spaceBetween: 10,
      slidesPerView: 1,
      pagination: { clickable: true },
      loop: hasEnoughSlides, // ✅ Only enable loop if enough slides
      autoplay: hasEnoughSlides
        ? {
            // ✅ Only autoplay if enough slides
            delay: 3000,
            disableOnInteraction: false,
          }
        : false,
    };
  };

  if (loading) {
    return (
      <div className="main-container1">
        <div className="swipers-container">
          <div className="swiper-loading">Loading featured products...</div>
        </div>
      </div>
    );
  }
  return (
    <div className="main-container1">
      <div className="swipers-container">
        {/* Featured Products Swiper */}
        <div className="swiper-wrapper">
          <div className="swiper-header">
            <h3>Featured Products</h3>
          </div>
          <Swiper {...getSwiperParams} className="custom-swiper">
            {featuredProducts.length > 0 ? (
              featuredProducts.map((product) => (
                <SwiperSlide key={product._id}>
                  <div className="slide-content">
                    <img
                      src={
                        product.images && product.images.length > 0
                          ? product.images[0]
                          : "/images/placeholder.jpg"
                      }
                      alt={product.name}
                      className="swiper-image"
                    />
                    <div className="product-overlay">
                      <Link to={`/${product.name}/${product._id}`}>
                        {" "}
                        <h4>{product.name}</h4>
                      </Link>
                      <p className="product-price">${product.price}</p>
                      {product.onSale && (
                        <span className="sale-badge">Sale</span>
                      )}
                    </div>
                  </div>
                </SwiperSlide>
              ))
            ) : (
              <SwiperSlide>
                <div className="slide-content no-products">
                  <p>No featured products available</p>
                </div>
              </SwiperSlide>
            )}
          </Swiper>
        </div>

        {/* New Arrivals Swiper */}
        <div className="swiper-wrapper">
          <div className="swiper-header">
            <h3>New Arrivals</h3>
          </div>
          <Swiper {...getSwiperParams} className="custom-swiper">
            {newArrivals.length > 0 ? (
              newArrivals.map((product) => (
                <SwiperSlide key={product._id}>
                  <div className="slide-content">
                    <img
                      src={
                        product.images && product.images.length > 0
                          ? product.images[0]
                          : "/images/placeholder.jpg"
                      }
                      alt={product.name}
                      className="swiper-image"
                    />
                    <div className="product-overlay">
                      <Link to={`/${product.name}/${product._id}`}>
                        {" "}
                        <h4>{product.name}</h4>
                      </Link>
                      <p className="product-price">${product.price}</p>
                      <span className="new-badge">New</span>
                    </div>
                  </div>
                </SwiperSlide>
              ))
            ) : (
              <SwiperSlide>
                <div className="slide-content no-products">
                  <p>No new arrivals available</p>
                </div>
              </SwiperSlide>
            )}
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default MainContainer1;
