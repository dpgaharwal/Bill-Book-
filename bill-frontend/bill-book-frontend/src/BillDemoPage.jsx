import React, { useState } from "react";
import styles from "./BillDemoPage.module.css";
import * as api from "./api";
import CustomerModal from "./components/CustomerModal";
import ProductModal from "./components/ProductModal";
import ProductTable from "./components/ProductTable";
import BillSummary from "./components/BillSummary";

const initialCustomer = {
  id: null,
  name: "",
  mobile: "",
  prevDues: "",
  invoiceNo: "",
  invoiceDate: "",
};

const BillDemoPage = () => {
  const [customer, setCustomer] = useState(initialCustomer);
  const [products, setProducts] = useState([]);
  const [showCustomerModal, setShowCustomerModal] = useState(false);
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [paidAmount, setPaidAmount] = useState(0);
  const [paymentType, setPaymentType] = useState("Cash");

  // Open customer modal
  const openCustomerModal = () => setShowCustomerModal(true);

  // Save or update customer
  const handleSaveCustomer = async (data) => {
    try {
      let savedCustomer;
      if (data.id) {
        const res = await api.updateCustomer(data.id, data);
        savedCustomer = res.data;
      } else {
        const res = await api.saveCustomer(data);
        savedCustomer = res.data;
      }
      setCustomer(savedCustomer);
      setShowCustomerModal(false);
      setErrorMessage("");
    } catch (err) {
      setErrorMessage("Failed to save customer.");
      setTimeout(() => setErrorMessage(""), 4000);
    }
  };

  // Open product modal for add or edit
  const openProductModal = (index = null) => {
    setEditingIndex(index);
    setShowProductModal(true);
  };

  // Save or update product line item
  const handleSaveProduct = (data) => {
    setProducts((prev) => {
      if (editingIndex !== null) {
        const newProducts = [...prev];
        newProducts[editingIndex] = data;
        return newProducts;
      } else {
        // Add new product line item
        return [...prev, data];
      }
    });
    setShowProductModal(false);
    setEditingIndex(null);
  };

  // Delete product line item
  const handleDeleteProduct = (index) => {
    setProducts((prev) => prev.filter((_, i) => i !== index));
  };

  // Save entire bill to backend
  const handleSaveBill = async () => {
    if (!customer.id) {
      setErrorMessage(
        "Please save or select a customer before saving the bill."
      );
      setTimeout(() => setErrorMessage(""), 4000);
      return;
    }
    if (products.length === 0) {
      setErrorMessage("Add at least one product before saving the bill.");
      setTimeout(() => setErrorMessage(""), 4000);
      return;
    }
    try {
      // Prepare billProducts for API with product id, quantity and tax
      const billProducts = products.map((p) => ({
        product: { id: p.id },
        quantity: p.quantity,
        tax: p.tax,
      }));

      const billData = {
        customer: { id: customer.id },
        billProducts,
        totalAmount: 0, // Backend calculates these
        totalDiscount: 0,
        netAmount: 0,
        paidAmount,
        paymentType,
        dueAmount: 0,
      };

      const response = await api.saveBill(billData);
      alert(`Bill saved successfully! Bill ID: ${response.data.id}`);

      // Reset the form
      setCustomer(initialCustomer);
      setProducts([]);
      setPaidAmount(0);
      setPaymentType("Cash");
      setErrorMessage("");
    } catch (err) {
      setErrorMessage(
        "Failed to save bill: " + (err.response?.data?.message || err.message)
      );
      setTimeout(() => setErrorMessage(""), 6000);
    }
  };

  return (
    <div className={styles.billContainer}>
      <div className={styles.panel}>
        <header className={styles.headerBar}>
          <span className={styles.logo}>🧾 Bill Book</span>
          <button onClick={openCustomerModal} className={styles.raisedBtn}>
            {customer.id ? "Edit Customer" : "Add Customer"}
          </button>
        </header>

        <section className={styles.sectionBox}>
          <div className={styles.sectionTitle}>Customer Details</div>
          <div className={styles.customerGrid}>
            <div>
              <span>Name:</span>
              <input
                value={customer.name}
                readOnly
                className={styles.disabledInput}
              />
            </div>
            <div>
              <span>Mobile:</span>
              <input
                value={customer.mobile}
                readOnly
                className={styles.disabledInput}
              />
            </div>
            <div>
              <span>Prev Dues:</span>
              <input
                value={customer.prevDues}
                readOnly
                className={styles.disabledInput}
              />
            </div>
            <div>
              <span>Invoice #:</span>
              <input
                value={customer.invoiceNo}
                readOnly
                className={styles.disabledInput}
              />
            </div>
            <div>
              <span>Invoice Date:</span>
              <input
                value={customer.invoiceDate}
                readOnly
                className={styles.disabledInput}
              />
            </div>
          </div>
        </section>

        <section className={styles.sectionBox} style={{ marginTop: 22 }}>
          <div className={styles.sectionTitleRow}>
            <span>Products</span>
            <button
              onClick={() => openProductModal(null)}
              className={styles.outlineBtn}
            >
              + Add Product
            </button>
          </div>
          <ProductTable
            products={products}
            onEdit={openProductModal}
            onDelete={handleDeleteProduct}
          />
        </section>

        <section className={styles.sectionBox} style={{ marginTop: 10 }}>
          <BillSummary products={products} />
          <div className={styles.billInputsRow}>
            <div>
              <label htmlFor="paidAmount" className={styles.label}>
                Paid Amount
              </label>
              <input
                id="paidAmount"
                type="number"
                className={styles.textInput}
                value={paidAmount}
                min={0}
                onChange={(e) => setPaidAmount(parseFloat(e.target.value) || 0)}
              />
            </div>
            <div>
              <label htmlFor="paymentType" className={styles.label}>
                Payment Type
              </label>
              <select
                id="paymentType"
                className={styles.textInput}
                value={paymentType}
                onChange={(e) => setPaymentType(e.target.value)}
              >
                <option value="Cash">Cash</option>
                <option value="Card">Card</option>
                <option value="UPI">UPI</option>
              </select>
            </div>
            <button className={styles.saveBtn} onClick={handleSaveBill}>
              💾 Save Bill
            </button>
          </div>
          {errorMessage && (
            <div className={styles.errorBox}>{errorMessage}</div>
          )}
        </section>
      </div>
      {showCustomerModal && (
        <CustomerModal
          customer={customer}
          onCancel={() => setShowCustomerModal(false)}
          onSave={handleSaveCustomer}
        />
      )}
      {showProductModal && (
        <ProductModal
          product={editingIndex !== null ? products[editingIndex] : null}
          onCancel={() => {
            setShowProductModal(false);
            setEditingIndex(null);
          }}
          onSave={handleSaveProduct}
        />
      )}
    </div>
  );
};

export default BillDemoPage;
