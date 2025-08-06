import React from "react";

export default function ProductTable({ products, onEdit, onDelete }) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table
        style={{
          width: "100%",
          borderCollapse: "separate",
          borderRadius: 8,
          boxShadow: "0 0 0 rgba(0,0,0,0)",
          marginBottom: "0.4rem",
          background: "#fff",
        }}
      >
        <thead style={{ background: "#dbeffe" }}>
          <tr>
            <th style={th}>Name</th>
            <th style={th}>Size</th>
            <th style={th}>Rate</th>
            <th style={th}>Quantity</th>
            <th style={th}>Tax %</th>
            <th style={th}>Total</th>
            <th style={th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.length === 0 ? (
            <tr>
              <td colSpan={7} style={{ textAlign: "center", padding: 18 }}>
                No products added.
              </td>
            </tr>
          ) : (
            products.map((p, idx) => {
              // Ensure numeric values
              const rate = Number(p.rate) || 0;
              const quantity = Number(p.quantity) || 0;
              const tax = Number(p.tax) || 0;

              const total = rate * quantity * (1 + tax / 100);

              return (
                <tr
                  key={p.id || idx}
                  style={{ background: "#f6faff", borderRadius: 4 }}
                >
                  <td style={td}>{p.name}</td>
                  <td style={td}>{p.size}</td>
                  <td style={td}>{rate.toFixed(2)}</td>
                  <td style={td}>{quantity}</td>
                  <td style={td}>{tax.toFixed(2)}</td>
                  <td style={td}>{total.toFixed(2)}</td>
                  <td style={td}>
                    <button onClick={() => onEdit(idx)} style={editBtn}>
                      Edit
                    </button>
                    <button onClick={() => onDelete(idx)} style={delBtn}>
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

const th = {
  padding: "8px 8px",
  background: "#dbeffe",
  color: "#085193",
  fontSize: "1.01rem",
  fontWeight: "bold",
  border: "none",
};
const td = {
  padding: "7px 8px",
  background: "#ffffff",
  borderBottom: "1px solid #e7eaf2",
  textAlign: "center",
  fontSize: "1.01rem",
};

const editBtn = {
  background: "#1997ef",
  color: "#fff",
  border: "none",
  borderRadius: 4,
  padding: "5px 12px",
  cursor: "pointer",
  fontWeight: 600,
  marginRight: 6,
};
const delBtn = {
  background: "#f43f5e",
  color: "#fff",
  border: "none",
  borderRadius: 4,
  padding: "5px 12px",
  cursor: "pointer",
  fontWeight: 600,
};
