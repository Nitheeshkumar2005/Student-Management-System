import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
// befor using this url we used normal localhost...but after we deployed we use this  
const BASE_URL = "https://student-management-system-1-dc3o.onrender.com";

export const Dashboard = () => {
  const navigate = useNavigate();
  const [totalStudents, setTotalStudents] = useState(0);
  const [topper, setTopper] = useState(null);
  const [average, setAverage] = useState(0);

  useEffect(() => {
    const fetchDashboardData = async () => {
      const token = localStorage.getItem("token");
      if (!token) { navigate("/login"); return; }

      try {
        const countRes = await axios.get(
          `${BASE_URL}/dashboard/studentCount`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setTotalStudents(countRes.data.totalStudents);

        const topperRes = await axios.get(
          `${BASE_URL}/dashboard/topper`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setTopper(topperRes.data.topper[0]);

        const avgRes = await axios.get(
          `${BASE_URL}/dashboard/average`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setAverage(avgRes.data.averageMarks);

      } catch (err) {
        console.log("Dashboard error:", err.response?.data || err.message);
        if (err.response?.status === 401) {
          localStorage.removeItem("token");
          navigate("/login");
        }
      }
    };
    fetchDashboardData();
  }, []);

  const roundedAverage = average ? average.toFixed(2) : 0;

  return (
    <div style={styles.wrapper}>
      <h2 style={styles.pageTitle}>Dashboard</h2>
      <p style={styles.pageSubtitle}>Welcome back! Here's your overview.</p>

      <div style={styles.cardGrid}>
        <div style={styles.card}>
          <div style={styles.cardIcon}>👨‍🎓</div>
          <div style={styles.cardLabel}>Total Students</div>
          <div style={styles.cardValue}>{totalStudents}</div>
        </div>
        <div style={styles.card}>
          <div style={styles.cardIcon}>📊</div>
          <div style={styles.cardLabel}>Average Marks</div>
          <div style={styles.cardValue}>{roundedAverage}</div>
        </div>
        <div style={styles.card}>
          <div style={styles.cardIcon}>🏆</div>
          <div style={styles.cardLabel}>Top Scorer</div>
          <div style={styles.cardValue}>{topper ? topper.marks : "—"}</div>
        </div>
      </div>

      {topper && (
        <div style={styles.topperCard}>
          <div style={styles.topperLeft}>
            <div style={styles.topperAvatar}>
              {topper.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <div style={styles.topperName}>{topper.name}</div>
              <div style={styles.topperSub}>Top Scorer</div>
            </div>
          </div>
          <div style={styles.topperMarks}>{topper.marks} marks</div>
        </div>
      )}

      <button style={styles.manageBtn} onClick={() => navigate("/students")}>
        Manage Students →
      </button>
    </div>
  );
};

const styles = {
  wrapper: { padding: "32px", maxWidth: "960px", margin: "0 auto" },
  pageTitle: { fontSize: "24px", fontWeight: "bold", color: "#ffffff", marginBottom: "6px" },
  pageSubtitle: { fontSize: "14px", color: "#94a3b8", marginBottom: "32px" },
  cardGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px", marginBottom: "28px" },
  card: { backgroundColor: "#1e1e2f", borderRadius: "14px", padding: "24px", border: "1px solid #2e2e45" },
  cardIcon: { fontSize: "28px", marginBottom: "12px" },
  cardLabel: { fontSize: "13px", color: "#94a3b8", marginBottom: "8px" },
  cardValue: { fontSize: "32px", fontWeight: "bold", color: "#a78bfa" },
  topperCard: {
    backgroundColor: "#1e1e2f", borderRadius: "14px", padding: "20px 24px",
    border: "1px solid #2e2e45", borderLeft: "4px solid #a78bfa",
    display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "28px"
  },
  topperLeft: { display: "flex", alignItems: "center", gap: "16px" },
  topperAvatar: {
    width: "46px", height: "46px", borderRadius: "50%",
    backgroundColor: "#a78bfa22", color: "#a78bfa",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: "20px", fontWeight: "bold"
  },
  topperName: { fontSize: "16px", fontWeight: "bold", color: "#ffffff" },
  topperSub: { fontSize: "13px", color: "#94a3b8", marginTop: "2px" },
  topperMarks: { fontSize: "20px", fontWeight: "bold", color: "#a78bfa" },
  manageBtn: {
    backgroundColor: "#a78bfa", color: "white", border: "none",
    padding: "12px 28px", borderRadius: "10px", fontSize: "15px",
    fontWeight: "bold", cursor: "pointer"
  },
}
;