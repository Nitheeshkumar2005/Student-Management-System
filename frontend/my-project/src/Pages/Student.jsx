import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export const Student = () => {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [password, setPassword] = useState("");
  const [marks, setMarks] = useState("");
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);

  const fetchStudents = async (page = 1) => {
    const token = localStorage.getItem("token");
    if (!token) { navigate("/login"); return; }
    try {
      const res = await axios.get(
        `http://localhost:5000/students?page=${page}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setStudents(res.data.student);
      setCurrentPage(res.data.currentPage);
      setTotalPage(res.data.totalPage);
    } catch (err) {
      console.log("Fetch error:", err.response?.data || err.message);
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/login");
      }
    }
  };

  useEffect(() => { fetchStudents(1); }, []);

  const addStudent = async (e) => {
    e.preventDefault();
    if (!name || !rollNo || !marks) { alert("Please fill all fields"); return; }
    const token = localStorage.getItem("token");
    try {
      await axios.post(
        "http://localhost:5000/students",
         { 
          name, 
          rollNo: Number(rollNo), 
          marks: Number(marks),
          email: `${rollNo}@student.com`,  
          password,               
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Student Added ✅");
      setName(""); setRollNo(""); setMarks("") ;setPassword("");
      fetchStudents(currentPage);
    } catch (err) {
      console.log("Add error:", err.response?.data || err.message);
    }
  };

  const deleteStudent = async (id) => {
    const token = localStorage.getItem("token");
    try {
      await axios.delete(`http://localhost:5000/students/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Student Deleted 🗑️");
      fetchStudents(currentPage);
    } catch (err) {
      console.log("Delete error:", err.response?.data || err.message);
    }
  };

  const editStudent = (std) => {
    setName(std.name); setRollNo(std.rollNo);
    setMarks(std.marks); setEditId(std._id);
  };

  const updateStudent = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    try {
      await axios.put(
        `http://localhost:5000/students/${editId}`,
        { name, rollNo: Number(rollNo), marks: Number(marks) },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Student Updated ✅");
      setEditId(null); setName(""); setRollNo(""); setMarks("");
      fetchStudents(currentPage);
    } catch (err) {
      console.log("Update error:", err.response?.data || err.message);
    }
  };

  const filteredStd = students.filter((std) =>
    std.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.wrapper}>
      <h2 style={styles.pageTitle}>Student Management</h2>
      <p style={styles.pageSubtitle}>Add, edit, delete and search students.</p>

      <div style={styles.formCard}>
        <h3 style={styles.formTitle}>{editId ? "✏️ Update Student" : "➕ Add Student"}</h3>
        <form onSubmit={editId ? updateStudent : addStudent}>
          <div style={styles.formGrid}>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Name</label>
              <input placeholder="Student name" value={name} onChange={(e) => setName(e.target.value)} style={styles.input} />
            </div>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Roll No</label>
              <input placeholder="101" value={rollNo} onChange={(e) => setRollNo(e.target.value)} style={styles.input} />
            </div>
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Marks</label>
              <input placeholder="85" value={marks} onChange={(e) => setMarks(e.target.value)} style={styles.input} />
            </div>
            <div style={styles.fieldGroup}>
  <label style={styles.label}>Password</label>
  <input
    placeholder="Password"
    type="password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    style={styles.input}
  />
</div>
          </div>
          <div style={{ display: "flex", gap: "12px", marginTop: "16px" }}>
            <button type="submit" style={styles.addBtn}>
              {editId ? "Update Student" : "Add Student"}
            </button>
            {editId && (
              <button type="button" onClick={() => { setEditId(null); setName(""); setRollNo(""); setMarks(""); }} style={styles.cancelBtn}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div style={styles.searchWrap}>
        <input
          placeholder="🔍 Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.searchInput}
        />
      </div>

      <div style={styles.tableWrap}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.thead}>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Roll No</th>
              <th style={styles.th}>Marks</th>
              <th style={styles.th}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredStd.map((std) => (
              <tr key={std._id} style={styles.tr}>
                <td style={styles.td}>{std.name}</td>
                <td style={styles.td}>{std.rollNo}</td>
                <td style={styles.td}>{std.marks}</td>
                <td style={styles.td}>
                  <button onClick={() => editStudent(std)} style={styles.editBtn}>Edit</button>
                  <button onClick={() => deleteStudent(std._id)} style={styles.deleteBtn}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={styles.pagination}>
        <button
          onClick={() => fetchStudents(currentPage - 1)}
          disabled={currentPage === 1}
          style={{ ...styles.pgBtn, opacity: currentPage === 1 ? 0.4 : 1 }}
        >
          ← Previous
        </button>
        <span style={styles.pgInfo}>Page {currentPage} of {totalPage}</span>
        <button
          onClick={() => fetchStudents(currentPage + 1)}
          disabled={currentPage === totalPage}
          style={{ ...styles.pgBtn, opacity: currentPage === totalPage ? 0.4 : 1 }}
        >
          Next →
        </button>
      </div>
    </div>
  );
};

const styles = {
  wrapper: { padding: "32px", maxWidth: "960px", margin: "0 auto" },
  pageTitle: { fontSize: "24px", fontWeight: "bold", color: "#ffffff", marginBottom: "6px" },
  pageSubtitle: { fontSize: "14px", color: "#94a3b8", marginBottom: "28px" },
  formCard: { backgroundColor: "#1e1e2f", borderRadius: "14px", padding: "24px", border: "1px solid #2e2e45", marginBottom: "24px" },
  formTitle: { color: "#ffffff", fontSize: "16px", fontWeight: "bold", marginBottom: "20px" },
  formGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" },
  fieldGroup: { display: "flex", flexDirection: "column" },
  label: { color: "#94a3b8", fontSize: "13px", marginBottom: "6px" },
  input: { padding: "10px 14px", borderRadius: "8px", border: "1px solid #2e2e45", backgroundColor: "#13131f", color: "#ffffff", fontSize: "14px", outline: "none" },
  addBtn: { backgroundColor: "#a78bfa", color: "white", border: "none", padding: "10px 24px", borderRadius: "8px", fontSize: "14px", fontWeight: "bold", cursor: "pointer" },
  cancelBtn: { backgroundColor: "transparent", color: "#94a3b8", border: "1px solid #2e2e45", padding: "10px 24px", borderRadius: "8px", fontSize: "14px", cursor: "pointer" },
  searchWrap: { marginBottom: "20px" },
  searchInput: { padding: "10px 16px", borderRadius: "8px", border: "1px solid #2e2e45", backgroundColor: "#1e1e2f", color: "#ffffff", fontSize: "14px", width: "280px", outline: "none" },
  tableWrap: { backgroundColor: "#1e1e2f", borderRadius: "14px", border: "1px solid #2e2e45", overflow: "hidden", marginBottom: "20px" },
  table: { width: "100%", borderCollapse: "collapse" },
  thead: { backgroundColor: "#13131f" },
  th: { padding: "14px 20px", textAlign: "left", color: "#94a3b8", fontSize: "13px", fontWeight: "500", borderBottom: "1px solid #2e2e45" },
  tr: { borderBottom: "1px solid #2e2e45" },
  td: { padding: "14px 20px", color: "#ffffff", fontSize: "14px" },
  editBtn: { backgroundColor: "#a78bfa22", color: "#a78bfa", border: "none", padding: "6px 14px", borderRadius: "6px", cursor: "pointer", fontSize: "13px", marginRight: "8px", fontWeight: "bold" },
  deleteBtn: { backgroundColor: "#ef444422", color: "#ef4444", border: "none", padding: "6px 14px", borderRadius: "6px", cursor: "pointer", fontSize: "13px", fontWeight: "bold" },
  pagination: { display: "flex", alignItems: "center", gap: "16px" },
  pgBtn: { backgroundColor: "#1e1e2f", color: "#ffffff", border: "1px solid #2e2e45", padding: "8px 20px", borderRadius: "8px", cursor: "pointer", fontSize: "14px" },
  pgInfo: { color: "#94a3b8", fontSize: "14px" },
};