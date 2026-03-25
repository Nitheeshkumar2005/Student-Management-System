import { useState } from 'react';
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import React from 'react';

// befor using this url we used normal localhost...but after we deployed we use this
const BASE_URL = "https://student-management-system-1-dc3o.onrender.com";

export const Register = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!name || !rollNo || !email || !password) {
      alert("Please fill all fields!");
      return;
    }

    try {
      const res = await axios.post(
        `${BASE_URL}/students/register`,
        { name, rollNo: Number(rollNo), email, password }
      );
      console.log(res.data);
      alert("Registered Successfully! Please Login ✅");
      navigate("/login");
    } catch (err) {
      console.log("Register error:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Register failed!");
    }
  };


  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <div style={styles.logoArea}>
          <span style={styles.logoIcon}>🎓</span>
          <span style={styles.logoText}>Student MS</span>
        </div>
        <h2 style={styles.title}>Create account</h2>
        <p style={styles.subtitle}>Fill in your details to register</p>
        <form onSubmit={handleRegister}>
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Name</label>
            <input
              type="text"
              value={name}
              placeholder="Your name"
              onChange={(e) => setName(e.target.value)}
              style={styles.input}
            />
          </div>
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Roll No</label>
            <input
              type="number"
              value={rollNo}
              placeholder="101"
              onChange={(e) => setRollNo(e.target.value)}
              style={styles.input}
            />
          </div>
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              value={email}
              placeholder="your@email.com"
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
            />
          </div>
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              value={password}
              placeholder="••••••••"
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
            />
          </div>
          <button type="submit" style={styles.btn}>Register</button>
        </form>
        <p style={styles.linkText}>
          Already have account?{" "}
          <span onClick={() => navigate("/login")} style={styles.link}>
            Login here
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
  fieldGroup: { marginBottom: "16px" },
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