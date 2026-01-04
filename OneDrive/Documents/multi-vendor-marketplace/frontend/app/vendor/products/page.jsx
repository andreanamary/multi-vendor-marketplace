"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../../lib/supabaseClient";

export default function VendorProductsPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [error, setError] = useState("");

  // 🔐 Check login + load products
  useEffect(() => {
    const checkAuthAndLoad = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/login");
        return;
      }

      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        setError(error.message);
      } else {
        setProducts(data || []);
      }

      setLoading(false);
    };

    checkAuthAndLoad();
  }, [router]);

  // ➕ Add Product
  const handleAddProduct = async (e) => {
    e.preventDefault();
    setError("");

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      router.push("/login");
      return;
    }

    const { error } = await supabase.from("products").insert([
      {
        vendor_id: user.id,
        name,
        description,
        price,
        stock,
      },
    ]);

    if (error) {
      setError(error.message);
    } else {
      setName("");
      setDescription("");
      setPrice("");
      setStock("");
      window.location.reload();
    }
  };

  if (loading) {
    return <p style={{ padding: "20px" }}>Loading products...</p>;
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1>My Products</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* ➕ ADD PRODUCT FORM */}
      <form onSubmit={handleAddProduct} style={{ marginBottom: "30px" }}>
        <h3>Add New Product</h3>

        <input
          placeholder="Product name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{ display: "block", marginBottom: "10px", width: "300px" }}
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ display: "block", marginBottom: "10px", width: "300px" }}
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
          style={{ display: "block", marginBottom: "10px", width: "300px" }}
        />

        <input
          type="number"
          placeholder="Stock"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          style={{ display: "block", marginBottom: "10px", width: "300px" }}
        />

        <button type="submit">Add Product</button>
      </form>

      {/* 📦 PRODUCT LIST */}
      <h3>Your Products</h3>

      {products.length === 0 && <p>No products yet</p>}

      <ul>
        {products.map((product) => (
          <li key={product.id} style={{ marginBottom: "15px" }}>
            <strong>{product.name}</strong> <br />
            ₹{product.price} | Stock: {product.stock}
            <br />
            <small>{product.description}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}
