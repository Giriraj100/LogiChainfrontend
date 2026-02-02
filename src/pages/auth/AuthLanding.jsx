import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";

const AuthLanding = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate("/dashboard");
    } catch {
      alert("Invalid credentials");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {/* Project Name */}
        <h1 style={styles.project}>LogiChain</h1>
        <p style={styles.description}>
          A smart logistics & supply chain management platform
        </p>

        <form onSubmit={submit}>
          {/* Email */}
          <div style={styles.inputBox}>
            <span style={styles.icon}>📧</span>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={styles.input}
            />
          </div>

          {/* Password */}
          <div style={styles.inputBox}>
            <span style={styles.icon}>🔒</span>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={styles.input}
            />
          </div>

          <button type="submit" style={styles.loginBtn}>
            Login
          </button>
        </form>

        <p style={styles.footerText}>
          New here? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </div>
  );
};

export default AuthLanding;

/* ✅ STYLES OBJECT (THIS WAS MISSING EARLIER) */
const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f766e, #14b8a6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  },
  card: {
    background: "#fff",
    padding: "30px",
    borderRadius: "10px",
    width: "100%",
    maxWidth: "380px",
    textAlign: "center",
    boxShadow: "0 15px 30px rgba(0,0,0,0.25)",
  },
  project: {
    marginBottom: "5px",
    fontSize: "28px",
    fontWeight: "bold",
  },
  description: {
    fontSize: "14px",
    color: "#555",
    marginBottom: "25px",
  },
  inputBox: {
    display: "flex",
    alignItems: "center",
    border: "1px solid #ddd",
    borderRadius: "6px",
    marginBottom: "15px",
    padding: "10px",
  },
  icon: {
    marginRight: "8px",
    fontSize: "18px",
  },
  input: {
    border: "none",
    outline: "none",
    width: "100%",
    fontSize: "14px",
  },
  loginBtn: {
    width: "100%",
    backgroundColor: "#14b8a6",
    color: "#fff",
    padding: "10px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
    marginTop: "10px",
  },
  footerText: {
    marginTop: "18px",
    fontSize: "14px",
  },
};
