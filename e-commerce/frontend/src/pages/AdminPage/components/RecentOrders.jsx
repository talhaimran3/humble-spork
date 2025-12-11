// e-commerce/frontend/src/pages/AdminPage/components/RecentOrders.jsx
// Updated: Adjusted classNames for consistency with minimalist theme.
import React, { useState, useEffect, useMemo } from "react";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Spinner,
  Pagination,
} from "@heroui/react";
import API from "../../../api";
import "../../../styles/AdminPage/RecentOrders.css";

export default function RecentOrders() {
  const [orders, setOrders] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [sortDescriptor, setSortDescriptor] = useState({
    column: "createdAt",
    direction: "descending",
  });

  const itemsPerPage = 10;

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const res = await API.get("/admin/dashboard/recentorders", {
          params: { page, limit: itemsPerPage },
        });
        const data = res.data.data || res.data.recentOrder || res.data;
        setOrders(data);
        setTotalPages(res.data.totalPages || 1);
      } catch (err) {
        console.error("Failed to load orders:", err);
        setOrders([]);
        setTotalPages(1);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [page]);

  const items = useMemo(() => {
    let sorted = [...orders];

    if (sortDescriptor.column) {
      sorted.sort((a, b) => {
        let first = a[sortDescriptor.column];
        let second = b[sortDescriptor.column];

        if (sortDescriptor.column === "customerName") {
          first = a.user?.name || "";
          second = b.user?.name || "";
        }
        if (sortDescriptor.column === "createdAt") {
          first = new Date(first);
          second = new Date(second);
        }
        if (sortDescriptor.column === "product") {
          first = a.items?.[0]?.product?.name || "";
          second = b.items?.[0]?.product?.name || "";
        }

        let cmp = first < second ? -1 : first > second ? 1 : 0;
        if (sortDescriptor.direction === "descending") cmp *= -1;
        return cmp;
      });
    }

    return sorted;
  }, [orders, sortDescriptor]);

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  // Helper: get page numbers for limited pagination display
  const getPageNumbers = () => {
    const maxButtons = 3; // max buttons to display
    const pages = [];
    let start = Math.max(page - 2, 1);
    let end = Math.min(start + maxButtons - 1, totalPages);

    // adjust start if we're near the end
    start = Math.max(end - maxButtons + 1, 1);

    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  };

  return (
    <div className="recent-orders">
      <h2 className="recent-orders__title">Recent Orders</h2>

      <Table
        aria-label="Recent orders with sorting and pagination"
        sortDescriptor={sortDescriptor}
        onSortChange={setSortDescriptor}
        classNames={{
          wrapper: "recent-orders__table-wrapper",
          table: "recent-orders__table",
        }}
      >
        <TableHeader>
          <TableColumn key="orderId" allowsSorting>
            ORDER ID
          </TableColumn>
          <TableColumn key="createdAt" allowsSorting>
            DATE
          </TableColumn>
          <TableColumn key="product" allowsSorting>
            Product
          </TableColumn>
          <TableColumn key="customerName" allowsSorting>
            CUSTOMER
          </TableColumn>
          <TableColumn key="totalAmount" allowsSorting>
            AMOUNT
          </TableColumn>
          <TableColumn key="phoneNumber" allowsSorting>
            Phone
          </TableColumn>
          <TableColumn key="address" allowsSorting>
            address
          </TableColumn>
          <TableColumn key="status" allowsSorting>
            STATUS
          </TableColumn>
        </TableHeader>

        <TableBody
          items={items}
          isLoading={loading}
          loadingContent={<Spinner label="Loading orders..." />}
        >
          {(item) => (
            <TableRow key={item._id}>
              <TableCell className="recent-orders__id">
                #{item.orderId || item._id.slice(-8).toUpperCase()}
              </TableCell>

              <TableCell className="recent-orders__date">
                {formatDate(item.createdAt)}
              </TableCell>
              <TableCell className="recent-orders__date">
                {item.items?.[0]?.product?.name || "—"}
              </TableCell>
              <TableCell>
                <div className="recent-orders__customer">
                  <div className="recent-orders__customer-name">
                    {item.user?.name || "Guest"}
                  </div>
                  <div className="recent-orders__customer-email">
                    {item.user?.email || "—"}
                  </div>
                </div>
              </TableCell>

              <TableCell className="recent-orders__amount">
                ${Number(item.totalAmount || 0).toFixed(2)}
              </TableCell>

              <TableCell>{item.user?.phone || "—"}</TableCell>

              <TableCell>{item.user?.address || "—"}</TableCell>

              <TableCell>
                <span
                  className={`recent-orders__status recent-orders__status--${item.status?.toLowerCase() || "pending"}`}
                >
                  {item.status || "pending"}
                </span>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      {/* Custom Pagination */}
      {totalPages > 1 && (
        <div className="recent-orders__pagination">
          <button
            className="pagination-prev"
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            disabled={page === 1}
          >
            &lt;
          </button>

          {getPageNumbers()[0] > 1 && (
            <>
              <button onClick={() => setPage(1)} className="pagination-item">
                1
              </button>
              <span className="pagination-ellipsis">…</span>
            </>
          )}

          {getPageNumbers().map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={p === page ? "pagination-cursor" : "pagination-item"}
            >
              {p}
            </button>
          ))}

          {getPageNumbers().slice(-1)[0] < totalPages && (
            <>
              <span className="pagination-ellipsis">…</span>
              <button
                onClick={() => setPage(totalPages)}
                className="pagination-item"
              >
                {totalPages}
              </button>
            </>
          )}

          <button
            className="pagination-next"
            onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
            disabled={page === totalPages}
          >
            &gt;
          </button>
        </div>
      )}
    </div>
  );
}