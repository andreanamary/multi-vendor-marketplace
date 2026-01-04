import { createClient } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import StarRating from "@/app/components/StarRating";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

// 🔹 Helper: average rating
async function getAverageRating(productId) {
  const { data } = await supabase
    .from("reviews")
    .select("rating")
    .eq("product_id", productId);

  if (!data || data.length === 0) return 0;

  const total = data.reduce((sum, r) => sum + r.rating, 0);
  return total / data.length;
}

export default async function ProductPage({ params }) {
  const productId = params.id;

  // 🔹 Fetch product
  const { data: product, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", productId)
    .single();

  if (error || !product) {
    return <p style={{ padding: 40 }}>❌ Product not found</p>;
  }

  // 🔹 Fetch reviews
  const { data: reviews } = await supabase
    .from("reviews")
    .select("*")
    .eq("product_id", productId)
    .order("created_at", { ascending: false });

  // 🔹 Average rating
  const avgRating = await getAverageRating(productId);

  // 🔹 Stripe checkout action
  async function buyNow() {
    "use server";

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_SITE_URL}/api/checkout`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product }),
      }
    );

    const data = await res.json();
    redirect(data.url);
  }

  return (
    <div style={{ padding: 40, maxWidth: 800, margin: "auto" }}>
      <h1>{product.name}</h1>

      <StarRating rating={avgRating} />

      <p style={{ marginTop: 10 }}>{product.description}</p>

      <h2 style={{ marginTop: 20 }}>₹{product.price}</h2>

      {/* BUY BUTTON */}
      <form action={buyNow}>
        <button
          type="submit"
          style={{
            marginTop: 20,
            padding: "10px 20px",
            fontSize: 16,
            cursor: "pointer",
          }}
        >
          Buy Now
        </button>
      </form>

      <hr style={{ margin: "40px 0" }} />

      {/* REVIEWS */}
      <h2>Customer Reviews</h2>

      {reviews && reviews.length > 0 ? (
        reviews.map((r) => (
          <div
            key={r.id}
            style={{
              border: "1px solid #ddd",
              padding: 10,
              marginBottom: 10,
            }}
          >
            <StarRating rating={r.rating} />
            <p>{r.comment}</p>
          </div>
        ))
      ) : (
        <p>No reviews yet</p>
      )}
    </div>
  );
}
