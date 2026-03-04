import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import ProductList from "./ProductList";
import ProductForm from "./ProductForm";
import ProductDetails from "./ProductDetails";

function App() {

  
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Hawk Backpack",
      price: 1400,
      stock: 20,
      imageUrl: "https://imgs.search.brave.com/p7uXfNQmRIVPsB7pyNiGXx0j2_4ZtLVJvziZMUZdvqo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9yZWRo/YXdrdGFjdGljYWwu/Y29tL2Nkbi9zaG9w/L3Byb2R1Y3RzL1BM/LUJPQi1OTC0zNV8y/NTB4MjUwQDJ4Lmpw/Zz92PTE2NDA4NTQ5/MzU"
    },
    {
      id: 2,
      name: "Oxygen Shirt",
      price: 500,
      stock: 30,
      imageUrl: "https://imgs.search.brave.com/9dAkeV7TfWnvyaliIltgM3OPNvrcr_mC8Xt7ywYESG0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMtbmEuc3NsLWlt/YWdlcy1hbWF6b24u/Y29tL2ltYWdlcy9J/LzcxYzl2ZDNmTDdM/LmpwZw"
    },
    {
      id: 3,
      name: "Uniqlo Pants",
      price: 600,
      stock: 15,
      imageUrl: "https://imgs.search.brave.com/Qj_aABS9DrRvjT7bFATpiRBr6WdcJ88I9yy0EtnUJmQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLmVi/YXlpbWcuY29tL2lt/YWdlcy9nLzBhOEFB/ZVN3QzNacGNnZ0Yv/cy1sNDAwLndlYnA"
    },
    {
      id: 4,
      name: "Crocs Sandals",
      price: 500,
      stock: 25,
      imageUrl: "https://imgs.search.brave.com/jcea4FdCaAy-VfS4wTjAx086Sm_RfLyr5jdGf1GEnbI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLmVi/YXlpbWcuY29tL2lt/YWdlcy9nL0dwa0FB/ZVN3VnhKcGxKRkkv/cy1sNDAwLndlYnA"
    },
    {
      id: 5,
      name: "Nike Air Force 1",
      price: 2000,
      stock: 25,
      imageUrl: "https://imgs.search.brave.com/YygacIlyV5qHmBdkFY_EwJwvjZFNcheGsI49M2m08bc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pOC5h/bXBsaWVuY2UubmV0/L3QvanBsL2pkZGVf/cHJvZHVjdF9saXN0/P3BsdT1qZF83MTk1/MjFfYmwmcWx0PTg1/JnFsdD05MiZ3PTM2/MyZoPTM2MyZ2PTEm/Zm10PWF1dG8"
    }
  
  ]);

  return (
    <BrowserRouter>
      <div className="container mt-4">
        <Routes>

          <Route
            path="/"
            element={<ProductList products={products} setProducts={setProducts} />}
          />

          <Route
            path="/add"
            element={<ProductForm products={products} setProducts={setProducts} />}
          />

          <Route
            path="/edit/:id"
            element={<ProductForm products={products} setProducts={setProducts} />}
          />

          <Route
            path="/details/:id"
            element={<ProductDetails products={products} />}
          />

        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;