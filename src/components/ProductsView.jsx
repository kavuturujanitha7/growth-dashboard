import { products } from "../data/products.js";

function ProductsView() {
  return (
    <div className="card">
      <h2 className="section-title">Products</h2>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr><th>ID</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th></tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.category}</td>
                <td>₹{p.price.toLocaleString("en-IN")}</td>
                <td>
                  <span className={p.stock < 20 ? "badge badge--refunded" : "badge badge--completed"}>
                    {p.stock < 20 ? `Low: ${p.stock}` : p.stock}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ProductsView;
