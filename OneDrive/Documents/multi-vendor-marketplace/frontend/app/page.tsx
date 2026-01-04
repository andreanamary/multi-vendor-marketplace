"use client";

export default function HomePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundImage: "url('/image.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Dark overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(0, 0, 0, 0.55)",
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          backgroundColor: "rgba(255,255,255,0.95)",
          padding: "40px",
          borderRadius: "16px",
          textAlign: "center",
          width: "420px",
          zIndex: 1,
        }}
      >
        <h1 style={{ color: "#444", marginBottom: "10px" }}>
          Multi-Vendor Marketplace
        </h1>

        <p style={{ color: "#666", marginBottom: "30px" }}>
          Buy & sell products from multiple vendors
        </p>

        <div style={{ display: "flex", gap: "20px", justifyContent: "center" }}>
          <button
            onClick={() => (window.location.href = "/login")}
            style={{
              padding: "12px 25px",
              backgroundColor: "#2f6f4e",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Login
          </button>

          <button
            onClick={() => (window.location.href = "/register")}
            style={{
              padding: "12px 25px",
              backgroundColor: "#555",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Register
          </button>
        </div>
      </div>
    </main>
  );
}
