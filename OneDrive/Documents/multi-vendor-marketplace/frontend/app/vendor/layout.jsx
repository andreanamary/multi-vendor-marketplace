"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import "../globals.css";

export default function VendorLayout({ children }) {
  const router = useRouter();

  const handleLogout = async () => {
    const { supabase } = await import("@/lib/supabaseClient");
    await supabase.auth.signOut();
    router.push("/login");
  };

  return (
    <div className="vendor-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">Vendor Panel</h2>

        <nav>
          <Link href="/vendor/dashboard">Dashboard</Link>
          <Link href="/vendor/products">Products</Link>
          <Link href="/vendor/orders">Orders</Link>
        </nav>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="vendor-content">{children}</main>
    </div>
  );
}
