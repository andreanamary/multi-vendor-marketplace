"use client";

import { useRouter } from "next/navigation";

export default function VendorHome() {
  const router = useRouter();

  return (
    <div style={styles.page}>
      {/* Header */}
      <h1 style={styles.title}>Vendor Dashboard</h1>
      <p style={styles.subtitle}>
        Manage your store from one place
      </p>

      {/* Cards */}
      <div style={styles.cardContainer}>
        <div style={styles.card} onClick={() => router.push("/vendor/dashboard")}>
          <h2 style={styles.cardTitle}>Dashboard</h2>
          <p style={styles.cardText}>
            View overall performance and statistics
          </p>
        </div>

        <div style={styles.card} onClick={() => router.push("/vendor/products")}>
          <h2 style={styles.cardTitle}>Products</h2>
          <p style={styles.cardText}>
            Add, view and manage your products
          </p>
        </div>

        <div style={styles.card} onClick={() => router.push("/vendor/orders")}>
          <h2 style={styles.cardTitle}>Orders</h2>
          <p style={styles.cardText}>
            Track customer orders and status
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#0f172a",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px",
    color: "#ffffff",
  },

  title: {
    fontSize: "36px",
    fontWeight: "700",
    marginBottom: "10px",
  },

  subtitle: {
    fontSize: "16px",
    color: "#cbd5f5",
    marginBottom: "40px",
  },

  cardContainer: {
    display: "flex",
    gap: "30px",
    flexWrap: "wrap",
    justifyContent: "center",
  },

  card: {
    backgroundColor: "#111827",
    borderRadius: "14px",
    padding: "30px",
    width: "260px",
    cursor: "pointer",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
    boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
  },

  cardTitle: {
    fontSize: "22px",
    marginBottom: "10px",
    color: "#6366f1",
  },

  cardText: {
    fontSize: "14px",
    color: "#e5e7eb",
    lineHeight: "1.6",
  },
};
