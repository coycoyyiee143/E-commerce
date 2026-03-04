import { useParams, Link } from "react-router-dom";

function ProductDetails({ products }) {

  const { id } = useParams();

  const product = products.find(
    (item) => item.id === parseInt(id)
  );

  if (!product) {
    return <h3 className="text-center text-danger mt-5">Product Not Found</h3>;
  }

  return (
    <div className="container mt-5">

      <div className="row">
        
        <div className="col-md-5 text-center">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="img-fluid rounded"
            style={{ maxHeight: "350px", objectFit: "contain" }}
          />
        </div>

        <div className="col-md-7">

          <h2 className="mb-3">{product.name}</h2>

          <h4 className="text-primary mb-3">
            ₱{product.price}
          </h4>

          <p className="mb-2">
            <strong>Stock:</strong> {product.stock}
          </p>

          <hr />

          <Link to="/" className="btn btn-outline-secondary">
            ← Back
          </Link>

        </div>

      </div>

    </div>
  );
}

export default ProductDetails;