"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import AuthGuard from "@/app/components/AuthGuard";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function VendorDashboard() {
  const [products, setProducts] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  // FETCH PRODUCTS
  const fetchProducts = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data } = await supabase
      .from("products")
      .select("*")
      .eq("vendor_id", user.id)
      .order("created_at", { ascending: false });

    setProducts(data || []);
  };

  // ADD PRODUCT
  const addProduct = async () => {
    if (!name || !price || !image) {
      alert("All fields required");
      return;
    }

    setLoading(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setLoading(false);
      return;
    }

    // UPLOAD IMAGE
    const fileName = `${Date.now()}-${image.name}`;

    const { error: uploadError } = await supabase.storage
      .from("product-images")
      .upload(fileName, image);

    if (uploadError) {
      alert("Image upload failed");
      setLoading(false);
      return;
    }

    const { data: imageData } = supabase.storage
      .from("product-images")
      .getPublicUrl(fileName);

    // INSERT PRODUCT
    await supabase.from("products").insert({
      name,
      price,
      image_url: imageData.publicUrl,
      vendor_id: user.id,
    });

    setName("");
    setPrice("");
    setImage(null);

    fetchProducts();
    setLoading(false);
  };

  // DELETE PRODUCT
  const deleteProduct = async (id: string) => {
    await supabase.from("products").delete().eq("id", id);
    fetchProducts();
  };

  return (
    <AuthGuard role="vendor">
      <div style={{ padding: "24px" }}>
        <h1 style={{ fontSize: "24px", fontWeight: "bold" }}>
          Vendor Dashboard
        </h1>

        {/* ADD PRODUCT FORM */}
        <div
          style={{
            border: "1px solid #ccc",
            padding: "16px",
            marginTop: "16px",
            borderRadius: "6px",
          }}
        >
          <h3>Add Product</h3>

          <input
            placeholder="Product Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ display: "block", marginTop: "8px" }}
          />

          <input
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            style={{ display: "block", marginTop: "8px" }}
          />

          <input
            type="file"
            onChange={(e) => setImage(e.target.files?.[0] || null)}
            style={{ display: "block", marginTop: "8px" }}
          />

          <button
            onClick={addProduct}
            disabled={loading}
            style={{ marginTop: "10px" }}
          >
            {loading ? "Adding..." : "Add Product"}
          </button>
        </div>

        {/* PRODUCT LIST */}
        <div style={{ marginTop: "24px" }}>
          <h3>Your Products</h3>

          {products.length === 0 && <p>No products yet.</p>}

          {products.map((p) => (
            <div
              key={p.id}
              style={{
                border: "1px solid #ddd",
                padding: "12px",
                marginTop: "10px",
                borderRadius: "6px",
              }}
            >
              <img
                src={p.image_url}
                width={120}
                style={{ borderRadius: "6px" }}
              />
              <h4>{p.name}</h4>
              <p>₹ {p.price}</p>

              <button onClick={() => deleteProduct(p.id)}>
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </AuthGuard>
  );
}
