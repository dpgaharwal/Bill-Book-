import axios from "axios";

axios.defaults.baseURL = "http://localhost:8080/api";

export const getProducts = () => axios.get("/products");
export const saveProduct = (data) => axios.post("/products", data);
export const updateProduct = (id, data) => axios.put(`/products/${id}`, data);
export const deleteProduct = (id) => axios.delete(`/products/${id}`);

export const getCustomers = () => axios.get("/customers");
export const saveCustomer = (data) => axios.post("/customers", data);
export const updateCustomer = (id, data) => axios.put(`/customers/${id}`, data);
export const deleteCustomer = (id) => axios.delete(`/customers/${id}`);

export const saveBill = (data) => axios.post("/bills", data);
export const getBills = () => axios.get("/bills");
export const getBill = (id) => axios.get(`/bills/${id}`);
