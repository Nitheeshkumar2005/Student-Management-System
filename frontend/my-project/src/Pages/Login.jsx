import { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import React from 'react';

// befor using this url we used normal localhost...but after we deployed we use this 

const BASE_URL = "https://student-management-system-1-dc3o.onrender.com";

export const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate('/dashboard');
    }
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${BASE_URL}/students/login`, {
        email,
        password
      });
      localStorage.setItem("token", res.data.token);
      alert("Login Successful ✅");
      navigate('/dashboard');
    } catch (err) {
      console.log("Login error:", err.response?.data || err.message);
      alert("Login failed ❌");
    }
  };


  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <div style={styles.logoArea}>
          <span style={styles.logoIcon}>🎓</span>
          <span style={styles.logoText}>Student MS</span>
        </div>
        <h2 style={styles.title}>Welcome back</h2>
        <p style={styles.subtitle}>Sign in to your account</p>
        <form onSubmit={handleLogin}>
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Email</label>
            <input
              type='email'
              value={email}
              placeholder='Enter your email'
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
            />
          </div>
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Password</label>
            <input
              type='password'
              value={password}
              placeholder='Enter your password'
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
            />
          </div>
          <button type='submit' style={styles.btn}>Login</button>
        </form>
        <p style={styles.linkText}>
          Don't have account?{" "}
          <span onClick={() => navigate("/register")} style={styles.link}>
            Register here
          </span>
        </p>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#0f0f1a",
  },
  card: {
    backgroundColor: "#1e1e2f",
    padding: "40px",
    borderRadius: "16px",
    width: "100%",
    maxWidth: "400px",
    boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
    border: "1px solid #2e2e45",
  },
  logoArea: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginBottom: "24px",
  },
  logoIcon: { fontSize: "24px" },
  logoText: {
    fontSize: "18px",
    fontWeight: "bold",
    color: "#a78bfa",
    letterSpacing: "1px",
  },
  title: {
    color: "#ffffff",
    fontSize: "22px",
    fontWeight: "bold",
    marginBottom: "6px",
  },
  subtitle: {
    color: "#94a3b8",
    fontSize: "14px",
    marginBottom: "28px",
  },
  fieldGroup: { marginBottom: "18px" },
  label: {
    display: "block",
    color: "#94a3b8",
    fontSize: "13px",
    marginBottom: "6px",
  },
  input: {
    width: "100%",
    padding: "10px 14px",
    borderRadius: "8px",
    border: "1px solid #2e2e45",
    backgroundColor: "#13131f",
    color: "#ffffff",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
  },
  btn: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#a78bfa",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "15px",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "8px",
  },
  linkText: {
    color: "#94a3b8",
    fontSize: "13px",
    textAlign: "center",
    marginTop: "20px",
  },
  link: {
    color: "#a78bfa",
    cursor: "pointer",
    fontWeight: "bold",
  },
};