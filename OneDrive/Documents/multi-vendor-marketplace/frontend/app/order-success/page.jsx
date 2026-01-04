import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export default async function OrderSuccess({ searchParams }) {
  const productId = searchParams.product_id;

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user && productId) {
    await supabase.from("orders").insert({
      user_id: user.id,
      product_id: productId,
      status: "paid",
    });
  }

  return (
    <div style={{ padding: 40 }}>
      <h1>✅ Order Successful</h1>
      <p>Your payment was completed successfully.</p>
    </div>
  );
}
