import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function ProductForm({ products, setProducts }) {

  const navigate = useNavigate();
  const { id } = useParams();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    if (id) {
      const existing = products.find(
        (p) => p.id === parseInt(id)
      );

      if (existing) {
        setName(existing.name);
        setPrice(existing.price);
        setStock(existing.stock);
        setImageUrl(existing.imageUrl);
      }
    }
  }, [id, products]);

  function handleSubmit(e) {
  e.preventDefault();

  if (!name || !price || !stock || !imageUrl) {
    alert("Please fill in all fields.");
    return;
  }

  if (id) {
    const updated = products.map(function(product) {
      if (product.id === parseInt(id)) {
        return { id: product.id, name, price, stock, imageUrl };
      }
      return product;
    });

    setProducts(updated);

  } else {
    const newProduct = {
      id: Date.now(),
      name,
      price,
      stock,
      imageUrl
    };

    setProducts([...products, newProduct]);
  }

  navigate("/");
}

  return (
    <div>
      <h2>{id ? "Edit Product" : "Add Product"}</h2>

      <form onSubmit={handleSubmit}>
        <input className="form-control mb-2"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input className="form-control mb-2"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input className="form-control mb-2"
          placeholder="Stock"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
        />

        <input className="form-control mb-2"
          placeholder="Image URL"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />

        <button className="btn btn-success">
          Save
        </button>
      </form>
    </div>
  );
}

export default ProductForm;