import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

export const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>

      {/* LOGO */}
      <div
        style={styles.logo}
        onClick={() => navigate("/dashboard")}
      >
        🎓 Student MS
      </div>

      {/* LINKS */}
      <div style={styles.links}>

        <span
          onClick={() => navigate("/dashboard")}
          style={{
            ...styles.link,
            ...(isActive("/dashboard") ? styles.activeLink : {})
          }}
        >
          Dashboard
        </span>

        <span
          onClick={() => navigate("/students")}
          style={{
            ...styles.link,
            ...(isActive("/students") ? styles.activeLink : {})
          }}
        >
          Students
        </span>

        <button onClick={logout} style={styles.logoutBtn}>
          Logout
        </button>

      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "14px 32px",
    backgroundColor: "#1e1e2f",
    color: "white",
    position: "sticky",
    top: 0,
    zIndex: 100,
    borderBottom: "1px solid #2e2e45",
  },
  logo: {
    fontSize: "20px",
    fontWeight: "bold",
    cursor: "pointer",
    color: "#a78bfa",
    letterSpacing: "1px",
  },
  links: {
    display: "flex",
    alignItems: "center",
    gap: "24px",
  },
  link: {
    cursor: "pointer",
    fontSize: "15px",
    color: "#cbd5e1",
    padding: "6px 12px",
    borderRadius: "6px",
  },
  activeLink: {
    backgroundColor: "#a78bfa",
    color: "white",
    fontWeight: "bold",
  },
  logoutBtn: {
    backgroundColor: "#ef4444",
    color: "white",
    border: "none",
    padding: "8px 18px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "bold",
  },
};