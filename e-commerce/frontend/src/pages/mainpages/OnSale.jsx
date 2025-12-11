//e-commerce/frontend/src/mainpages/OnSale.jsx
import { useEffect, useState } from "react";
import API from "../../api";
import ProductCard from "../../components/ProductCard";
import "../../styles/OnSale.css";

const OnSale = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await API.get("/home/products/onsale");
        console.log("onsale data received : ", res.data.products);
        setProducts(res.data?.products || []);
      } catch (error) {
        console.log("error fetching onsale products in the frontend ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return <div className="loading">Loading sale products...</div>;
  }

  return (
    <div className="on-sale-page">
      <div className="sale-header">
        <h1>On Sale Items</h1>
        <p>Special discounts on selected products</p>
      </div>

      {products.length === 0 ? (
        <div className="no-products">No products on sale at the moment</div>
      ) : (
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              showSaleBadge={true}
              discountPercentage={product.discountPercentage}
              originalPrice={product.price}
              salePrice={product.salePrice}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default OnSale;
