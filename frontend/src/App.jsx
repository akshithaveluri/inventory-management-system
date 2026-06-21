import Dashboard from "./components/Dashboard";
import AddProduct from "./components/AddProduct";
import ProductList from "./components/ProductList";

function App() {
  return (
    <div className="container mt-4">

      <h1 className="text-center mb-4">
        Inventory Management System
      </h1>

      <Dashboard />

      <AddProduct />

      <div className="mt-4">
        <ProductList />
      </div>

    </div>
  );
}

export default App;