"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabaseClient";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    if (data.session) {
      // 🔥 IMPORTANT: delay avoids middleware race condition
      setTimeout(() => {
        router.push("/vendor/orders");
      }, 300);
    } else {
      setError("Login failed. No session found.");
      setLoading(false);
    }
  };

  return (
    <div className="login-bg">
      <form className="login-card" onSubmit={handleLogin}>
        <h2>Login</h2>

        <label>Email</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Password</label>
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="error">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      {/* ✅ BACKGROUND + STYLES */}
      <style jsx>{`
        .login-bg {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background-image: url("/login-bg.jpg");
          background-size: cover;
          background-position: center;
        }

        .login-card {
          background: #fff0f0;
          padding: 30px;
          border-radius: 8px;
          width: 320px;
        }

        h2 {
          text-align: center;
          margin-bottom: 20px;
        }

        label {
          font-weight: bold;
        }

        input {
          width: 100%;
          padding: 8px;
          margin-bottom: 12px;
          border: 1px solid #999;
        }

        button {
          width: 100%;
          padding: 10px;
          background: #ddd;
          border: none;
          cursor: pointer;
        }

        .error {
          color: red;
          margin-bottom: 10px;
        }
      `}</style>
    </div>
  );
}
