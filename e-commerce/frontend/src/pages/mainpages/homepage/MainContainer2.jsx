//e-commerce/frontend/src/mainpages/homepage/MainContainer2.jsx
import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import API from "../../../api";
import { Link } from "react-router-dom";
// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";

// Import your CSS file for custom styles
import "../../../styles/MainContainer2.css";

const MainContainer2 = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await API.get("/home/products/popular");
        setProducts(res.data?.products || []);
      } catch (error) {
        console.error("Error fetching popular products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const swiperParams = {
    modules: [Pagination],
    spaceBetween: 10,
    slidesPerView: 1,
    pagination: { clickable: true },
    loop: products.length >= 3, // Only enable loop if enough products
    autoplay:
      products.length >= 3
        ? {
            delay: 3000,
            disableOnInteraction: false,
          }
        : false,
  };

  if (loading) {
    return (
      <div className="main-container2">
        <div className="swiper-loading">Loading popular products...</div>
      </div>
    );
  }

  return (
    <div className="main-container2">
      <h1>Popular Products</h1>
      <div className="swipers-container">
        <div className="swiper-wrapper">
          <Swiper {...swiperParams} className="custom-swiper">
            {products.length > 0 ? (
              products.map((product) => (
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
                        <h3>{product.name}</h3>
                      </Link>
                      <p className="product-price">${product.price}</p>
                      <p className="product-reviews">
                        {product.reviews} reviews
                      </p>
                    </div>
                  </div>
                </SwiperSlide>
              ))
            ) : (
              <SwiperSlide>
                <div className="slide-content no-products">
                  <p>No popular products found</p>
                </div>
              </SwiperSlide>
            )}
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default MainContainer2;
