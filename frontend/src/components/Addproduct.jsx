import { useState } from "react";
import api from "../services/api";

function AddProduct() {

  const [formData, setFormData] = useState({
    product_name: "",
    category: "",
    price: "",
    quantity: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await api.post("/products", formData);

    alert("Product Added");

    setFormData({
      product_name: "",
      category: "",
      price: "",
      quantity: ""
    });
  };

  return (
    <div className="card shadow p-4 mb-4">

      <h3 className="text-center mb-3">
        Add Product
      </h3>

      <form onSubmit={handleSubmit}>

        <input
          className="form-control mb-3"
          type="text"
          name="product_name"
          placeholder="Product Name"
          value={formData.product_name}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={formData.quantity}
          onChange={handleChange}
        />

        <button className="btn btn-primary w-100">
          Add Product
        </button>

      </form>
    </div>
  );
}

export default AddProduct;