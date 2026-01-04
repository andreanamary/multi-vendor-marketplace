"use client";

export default function UnauthorizedPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#111",
        color: "#fff",
      }}
    >
      <h1 style={{ fontSize: "32px", marginBottom: "10px" }}>
        🚫 Unauthorized
      </h1>

      <p>You don’t have permission to access this page.</p>

      <a
        href="/login"
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          background: "#fff",
          color: "#000",
          textDecoration: "none",
          borderRadius: "5px",
        }}
      >
        Go to Login
      </a>
    </div>
  );
}
