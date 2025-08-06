import React from "react";

export default function BillSummary({ products }) {
  const totalAmount = products.reduce(
    (sum, p) =>
      sum + (p.rate || 0) * (p.quantity || 0) * (1 + (p.tax || 0) / 100),
    0
  );
  return (
    <div
      style={{
        margin: "0.7rem 0 0.15rem 0",
        padding: "12px 10px",
        background: "#e9f7ff",
        border: "1.3px solid #bee5fb",
        borderRadius: 8,
        fontSize: "1.12rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <span style={{ fontWeight: 500 }}>Total Amount</span>
      <span style={{ fontWeight: 700, fontSize: "1.28rem", color: "#0679c3" }}>
        {totalAmount.toFixed(2)}
      </span>
    </div>
  );
}
