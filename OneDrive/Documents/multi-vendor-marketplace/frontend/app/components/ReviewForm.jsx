"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import { hasOrdered } from "@/app/lib/hasOrdered";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export default function ReviewForm({ productId, user }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [allowed, setAllowed] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    checkOrder();
  }, []);

  const checkOrder = async () => {
    const ok = await hasOrdered(user.id, productId);
    setAllowed(ok);
  };

  const submitReview = async () => {
    setLoading(true);

    const { error } = await supabase.from("reviews").insert({
      product_id: productId,
      user_id: user.id,
      rating,
      comment,
    });

    if (error) {
      alert(error.message);
    } else {
      alert("Review submitted successfully!");
      setComment("");
    }

    setLoading(false);
  };

  if (!allowed) {
    return <p style={{ color: "red" }}>⚠ Only customers who ordered can review.</p>;
  }

  return (
    <div style={{ border: "1px solid #ccc", padding: 16, marginTop: 20 }}>
      <h3>Add Review</h3>

      <select value={rating} onChange={(e) => setRating(e.target.value)}>
        {[5,4,3,2,1].map((r) => (
          <option key={r} value={r}>{r} ⭐</option>
        ))}
      </select>

      <br /><br />

      <textarea
        placeholder="Write your review..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        rows={4}
        style={{ width: "100%" }}
      />

      <br /><br />

      <button onClick={submitReview} disabled={loading}>
        {loading ? "Submitting..." : "Submit Review"}
      </button>
    </div>
  );
}
