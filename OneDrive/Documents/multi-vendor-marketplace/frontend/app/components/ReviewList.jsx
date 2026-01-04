"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export default function ReviewList({ productId }) {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    const { data } = await supabase
      .from("reviews")
      .select("*")
      .eq("product_id", productId)
      .order("created_at", { ascending: false });

    setReviews(data || []);
  };

  return (
    <div style={{ marginTop: 20 }}>
      <h3>Customer Reviews</h3>

      {reviews.length === 0 && <p>No reviews yet</p>}

      {reviews.map((r) => (
        <div key={r.id} style={{ borderBottom: "1px solid #ddd", padding: 10 }}>
          <strong>{r.rating} ⭐</strong>
          <p>{r.comment}</p>
        </div>
      ))}
    </div>
  );
}
