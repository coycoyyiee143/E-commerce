import { Link } from "react-router-dom";

function ProductList({ products, setProducts }) {

  function handleDelete(id) {
    const updated = products.filter(function(product) {
      return product.id !== id;
    });

    setProducts(updated);
  }

  return (
    <div>
      <h2>Product List</h2>

      <Link to="/add" className="btn btn-primary mb-3">
        Add Product
      </Link>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map(function(product) {
            return (
              <tr key={product.id}>
                <td>
                  <img src={product.imageUrl} alt={product.name} className="img-thumbnail" style={{ width: "100px" }} />
                </td>
                <td>{product.name}</td>
                <td>₱{product.price}</td>
                <td>{product.stock}</td>
                <td>
                  <Link to={`/details/${product.id}`} className="btn btn-info btn-sm me-2">
                    View
                  </Link>

                  <Link to={`/edit/${product.id}`} className="btn btn-warning btn-sm me-2">
                    Edit
                  </Link>

                  <button
                    onClick={() => handleDelete(product.id)}
                    className="btn btn-danger btn-sm"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default ProductList;