import { useEffect, useState } from "react";
import api from "../services/api";

function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await api.get("/products");
      setProducts(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="card shadow-lg border-0">

      <div className="card-header bg-dark text-white">
        <h3 className="text-center mb-0">
          Product Inventory
        </h3>
      </div>

      <div className="card-body">
        <div className="table-responsive">

          <table className="table table-striped table-hover">

            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Product Name</th>
                <th>Category</th>
                <th>Price (₹)</th>
                <th>Quantity</th>
              </tr>
            </thead>

            <tbody>
              {products.length > 0 ? (
                products.map((product) => (
                  <tr key={product.id}>
                    <td>{product.id}</td>
                    <td>{product.product_name}</td>
                    <td>{product.category}</td>
                    <td>₹{product.price}</td>
                    <td>
                      <span className="badge bg-success">
                        {product.quantity}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center">
                    No Products Found
                  </td>
                </tr>
              )}
            </tbody>

          </table>

        </div>
      </div>

    </div>
  );
}

export default ProductList;