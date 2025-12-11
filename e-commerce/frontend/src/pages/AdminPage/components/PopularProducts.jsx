// e-commerce/frontend/src/pages/AdminPage/components/PopularProducts.jsx
// Updated: Added class to h3 for total products.
import { useState, useEffect } from "react";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Spinner
} from "@heroui/react";
import API from "../../../api";
import "../../../styles/AdminPage/PopularProducts.css";
import Pagination from "@mui/material/Pagination";

export default function PopularProducts() {
  const [isLoading, setIsLoading] = useState(true);
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState("rating");
  const [direction, setDirection] = useState("desc");
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);

  // Fetch Data
  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        const res = await API.get("/admin/dashboard/popular", {
          params: { page, limit: 12, sortBy, direction },
        });

        setItems(res.data.products || []);
        setTotalPages(res.data.totalPages || 1);
        setTotalProducts(res.data.totalProducts || 0);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, [page, sortBy, direction]);

  // Handle Table Sorting
  const handleSort = (column) => {
    if (sortBy === column) {
      setDirection(direction === "asc" ? "desc" : "asc");
    } else {
      setSortBy(column);
      setDirection("desc");
    }
    setPage(1);
  };

  return (
    <div className="popular-products">
      <h2 className="popular-products__title">Popular Products</h2>
      <h3 className="popular-products__total">Total Products: {totalProducts}</h3>
      <div className="popular-products__table-wrapper">
        <Table
          aria-label="Popular products table"
          className="popular-products__table"
        >
          <TableHeader>
            <TableColumn
              key="name"
              allowsSorting
              onClick={() => handleSort("name")}
            >
              Name
            </TableColumn>

            <TableColumn
              key="createdAt"
              allowsSorting
              onClick={() => handleSort("createdAt")}
            >
              Date
            </TableColumn>

            <TableColumn key="category">Category</TableColumn>

            <TableColumn
              key="price"
              allowsSorting
              onClick={() => handleSort("price")}
            >
              Price
            </TableColumn>

            <TableColumn key="status">Status</TableColumn>
          </TableHeader>

          <TableBody
            isLoading={isLoading}
            loadingContent={<Spinner label="Loading..." />}
            emptyContent="No popular products found"
          >
            {items.map((item) => (
              <TableRow key={item._id}>
                <TableCell>{item.name}</TableCell>

                <TableCell>
                  {new Date(item.createdAt).toLocaleDateString()}
                </TableCell>

                <TableCell>{item.category?.name || "—"}</TableCell>

                <TableCell>${item.price?.toFixed(2)}</TableCell>

                <TableCell>{item.status || "Active"}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <div className="popular-products__pagination">
        {" "}
        <Pagination
          count={totalPages}
          page={page}
          onChange={(_,page) => setPage(page)}
          color="primary"
          shape="rounded"
          size="medium"
        />
      </div>
    </div>
  );
}