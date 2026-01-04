"use client";
import { supabase } from "@/lib/supabaseClient";

const checkout = async () => {
  const { data, error } = await supabase.rpc("checkout");

  if (error) {
    alert("Checkout failed: " + error.message);
  } else {
    alert("Order placed successfully!");
    console.log("Order ID:", data);
  }
};

export default function CheckoutButton() {
  return (
    <button
      onClick={checkout}
      className="bg-green-600 text-white px-4 py-2 rounded"
    >
      Place Order
    </button>
  );
}
