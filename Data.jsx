import React, { useEffect, useState } from "react";
import { getDatabase, set, ref, onValue, remove } from "firebase/database";
import { app } from "./Firebase";

const database = getDatabase(app);

export default function Data() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [users, setUsers] = useState({});
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const userRef = ref(database, "users/");
    onValue(userRef, (snapshot) => {
      setUsers(snapshot.val() || {});
    });
  }, []);

  function SendData() {
    if (!username || !email) {
      alert("Please fill all fields");
      return;
    }

    const id = editId ? editId : Date.now();

    set(ref(database, "users/" + id), {
      username,
      email,
    });

    setUsername("");
    setEmail("");
    setEditId(null);
  }

  function EditUser(id) {
    setUsername(users[id].username);
    setEmail(users[id].email);
    setEditId(id);
  }

  function DeleteUser(id) {
    if (window.confirm("Delete this user?")) {
      remove(ref(database, "users/" + id));
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>
          {editId ? "Update User" : "Create User"}
        </h2>

        <input
          style={styles.input}
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          style={styles.input}
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button style={styles.mainBtn} onClick={SendData}>
          {editId ? "Update" : "Save"}
        </button>
      </div>

      <div style={styles.card}>
        <h3 style={{ marginBottom: "15px" }}>Users List</h3>

        <table style={styles.table}>
          <thead>
            <tr>
              <th>Username</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {Object.keys(users).length === 0 ? (
              <tr>
                <td colSpan="3" style={styles.empty}>
                  No users found
                </td>
              </tr>
            ) : (
              Object.keys(users).map((id) => (
                <tr key={id}>
                  <td>{users[id].username}</td>
                  <td>{users[id].email}</td>
                  <td>
                    <button
                      style={styles.editBtn}
                      onClick={() => EditUser(id)}
                    >
                      Edit
                    </button>
                    <button
                      style={styles.deleteBtn}
                      onClick={() => DeleteUser(id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #1d2671, #c33764)",
    padding: "40px",
    fontFamily: "Segoe UI, sans-serif",
  },
  card: {
    background: "#fff",
    maxWidth: "500px",
    margin: "0 auto 30px",
    padding: "30px",
    borderRadius: "14px",
    boxShadow: "0 12px 30px rgba(0,0,0,0.2)",
  },
  title: {
    textAlign: "center",
    marginBottom: "25px",
    color: "#333",
  },
  input: {
    width: "100%",
    padding: "14px",
    marginBottom: "14px",
    borderRadius: "10px",
    border: "1px solid #ccc",
    fontSize: "15px",
  },
  mainBtn: {
    width: "100%",
    padding: "14px",
    background: "#c33764",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    fontSize: "16px",
    cursor: "pointer",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  editBtn: {
    background: "#4caf50",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    margin: "8px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  deleteBtn: {
    background: "#f44336",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  empty: {
    textAlign: "center",
    padding: "20px",
    color: "#777",
  },
};
