import React, { useState, useEffect } from "react";

const CustomerModal = ({ customer, onSave, onCancel }) => {
  const [form, setForm] = useState({
    id: null,
    name: "",
    mobile: "",
    prevDues: "",
    invoiceNo: "",
    invoiceDate: "",
  });

  useEffect(() => {
    if (customer) {
      setForm({
        ...customer,
        invoiceDate: customer.invoiceDate
          ? customer.invoiceDate.slice(0, 10)
          : "",
      });
    } else {
      setForm({
        id: null,
        name: "",
        mobile: "",
        prevDues: "",
        invoiceNo: "",
        invoiceDate: "",
      });
    }
  }, [customer]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Basic validation
    if (!form.name || !form.mobile || !form.invoiceNo || !form.invoiceDate) {
      alert("Please fill all required fields.");
      return;
    }
    onSave(form);
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>{form.id ? "Edit Customer" : "Add Customer"}</h3>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Name *</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label>Mobile *</label>
            <input
              name="mobile"
              value={form.mobile}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label>Prev Dues</label>
            <input
              name="prevDues"
              value={form.prevDues}
              onChange={handleChange}
            />
          </div>
          <div>
            <label>Invoice No *</label>
            <input
              name="invoiceNo"
              value={form.invoiceNo}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label>Invoice Date *</label>
            <input
              type="date"
              name="invoiceDate"
              value={form.invoiceDate}
              onChange={handleChange}
              required
            />
          </div>
          <div style={{ marginTop: 10 }}>
            <button type="submit">Save</button>
            <button type="button" onClick={onCancel} style={{ marginLeft: 10 }}>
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

export default CustomerModal;
