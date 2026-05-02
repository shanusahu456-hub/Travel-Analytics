import { useState } from "react";
import { login } from "../api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();
  const [data, setData] = useState({ email: "", password: "" });

  const handle = async () => {
    try {
      await login(data);
      nav("/dashboard");
    } catch {
      alert("Invalid credentials");
    }
  };

  return (
    <div style={container}>

      {/* LEFT SIDE TEXT */}
      <div style={left}>
        <h4 style={{ color: "#a3e635", letterSpacing: "2px" }}>
          I TRAVEL
        </h4>

        <h1 style={title}>
          BEYOND <br /> BORDERS
        </h1>

        <p style={subtitle}>
          Unlock the world, let your wanderlust guide you to your dream destinations.
        </p>
      </div>

      {/* RIGHT SIDE LOGIN */}
      <div style={card}>
        <h3 style={{ marginBottom: "20px" }}>Sign in</h3>

        <label>Email</label>
        <input
          placeholder="Enter your email"
          style={input}
          onChange={(e) =>
            setData({ ...data, email: e.target.value })
          }
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          style={input}
          onChange={(e) =>
            setData({ ...data, password: e.target.value })
          }
        />

        <button style={btn} onClick={handle}>
          Sign in
        </button>


      </div>
    </div>
  );
}

/* ---------- STYLES ---------- */

const container = {
  height: "100vh",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "50px",
  backgroundImage:
    "url('https://images.unsplash.com/photo-1506929562872-bb421503ef21')",
  backgroundSize: "cover",
  backgroundPosition: "center",
};

const left = {
  color: "white",
  maxWidth: "400px",
};

const title = {
  fontSize: "50px",
  fontWeight: "bold",
  lineHeight: "1.1",
};

const subtitle = {
  marginTop: "10px",
  fontSize: "14px",
  opacity: 0.8,
};

const card = {
  background: "rgba(255,255,255,0.9)",
  padding: "30px",
  borderRadius: "15px",
  width: "320px",
};

const input = {
  width: "100%",
  padding: "10px",
  margin: "8px 0 15px",
  borderRadius: "5px",
  border: "1px solid #ccc",
};

const btn = {
  width: "100%",
  padding: "12px",
  background: "#a3e635",
  border: "none",
  borderRadius: "5px",
  fontWeight: "bold",
  cursor: "pointer",
};