function Dashboard() {
  return (
    <div className="row mb-4">

      <div className="col-md-4">
        <div className="card shadow text-center">
          <div className="card-body">
            <h5>Total Products</h5>
            <h2>0</h2>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card shadow text-center">
          <div className="card-body">
            <h5>Total Stock</h5>
            <h2>0</h2>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card shadow text-center">
          <div className="card-body">
            <h5>Low Stock</h5>
            <h2>0</h2>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Dashboard;