import React, { useState, useEffect } from "react";

const ProductModal = ({ product, onSave, onCancel }) => {
  // product includes at least id, name, size, rate, plus quantity and tax for the bill line
  const [form, setForm] = useState({
    id: null,
    name: "",
    size: "",
    rate: 0,
    quantity: 1,
    tax: 0,
  });

  useEffect(() => {
    if (product) {
      setForm({
        id: product.id || null,
        name: product.name || "",
        size: product.size || "",
        rate: product.rate || 0,
        quantity: product.quantity || 1,
        tax: product.tax || 0,
      });
    } else {
      setForm({
        id: null,
        name: "",
        size: "",
        rate: 0,
        quantity: 1,
        tax: 0,
      });
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    // For quantity and tax, parse as numbers
    setForm((prev) => ({
      ...prev,
      [name]:
        name === "quantity"
          ? parseInt(value, 10) || 1
          : name === "tax"
          ? parseFloat(value) || 0
          : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || form.rate <= 0 || form.quantity <= 0) {
      alert("Please fill valid product name, rate and quantity");
      return;
    }
    const cleanedProduct = {
      ...form,
      rate: parseFloat(form.rate),
      quantity: parseInt(form.quantity, 10),
      tax: parseFloat(form.tax) || 0,
    };
    onSave(form);
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>{form.id ? "Edit Product" : "Add Product"}</h3>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Name *</label>
            <input name="name" value={form.name} onChange={handleChange} />
          </div>
          <div>
            <label>Size</label>
            <input name="size" value={form.size} onChange={handleChange} />
          </div>
          <div>
            <label>Rate *</label>
            <input
              name="rate"
              type="number"
              step="0.01"
              value={form.rate}
              onChange={handleChange}
            />
          </div>
          <div>
            <label>Quantity *</label>
            <input
              name="quantity"
              type="number"
              min="1"
              value={form.quantity}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label>Tax (%)</label>
            <input
              name="tax"
              type="number"
              min="0"
              step="0.01"
              value={form.tax}
              onChange={handleChange}
            />
          </div>
          <div style={{ marginTop: 10 }}>
            <button type="submit">Save</button>
            <button style={{ marginLeft: 10 }} type="button" onClick={onCancel}>
              Cancel
            </button>
          </div>
        </form>
      </div>
      <style>{`
        .modal-backdrop {
          position: fixed; inset: 0; background: rgba(0,0,0,0.3);
          display: flex; align-items: center; justify-content: center;
          z-index: 1000;
        }
        .modal {
          background: white; padding: 20px; border-radius: 6px; width: 320px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.3);
        }
        label {
          display: block; margin-bottom: 5px; font-weight: bold;
        }
        input {
          width: 100%; padding: 6px; margin-bottom: 12px;
          box-sizing: border-box;
        }
        button {
          padding: 8px 12px; cursor: pointer;
        }
      `}</style>
    </div>
  );
};

export default ProductModal;
