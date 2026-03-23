import { useState } from "react";

function App() {
  // 1. State for the form inputs
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "Student", // Default value
  });

  // 2. State for the list of registered users (Array)
  const [users, setUsers] = useState([]);

  // Handle input changes dynamically [cite: 191, 202]
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission [cite: 203, 204]
  const handleSubmit = (e) => {
    e.preventDefault(); // Stop page refresh [cite: 204]
    if (!formData.name || !formData.email)
      return alert("Please fill all fields");

    // Add current form data to the users list [cite: 164]
    setUsers([...users, { ...formData, id: Date.now() }]);

    // Reset the form fields [cite: 217, 218]
    setFormData({ name: "", email: "", role: "Student" });
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>User Registration</h2>

      {/* Registration Form [cite: 209] */}
      <form
        onSubmit={handleSubmit}
        style={{ marginBottom: "30px", display: "flex", gap: "10px" }}
      >
        <input
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
        />
        <input
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        <select name="role" value={formData.role} onChange={handleChange}>
          <option value="Student">Student</option>
          <option value="Teacher">Teacher</option>
          <option value="Admin">Admin</option>
        </select>
        <button type="submit">Register</button>
      </form>

      <hr />

      {/* Displaying User Cards [cite: 223, 225] */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "15px",
          marginTop: "20px",
        }}
      >
        {users.map((user) => (
          <div
            key={user.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              borderRadius: "8px",
              width: "200px",
            }}
          >
            <h3>{user.name}</h3>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>Role:</strong> {user.role}
            </p>
          </div>
        ))}
      </div>

      {users.length === 0 && <p>No users registered yet.</p>}
    </div>
  );
}

export default App;
