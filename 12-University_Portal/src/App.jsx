import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// --- 1. Dashboard Component (Profile Cards) ---
const Dashboard = ({ students }) => (
  <div style={{ padding: '20px' }}>
    <h2 style={{ color: '#2c3e50' }}>University Overview</h2>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '15px' }}>
      {students.map(s => (
        <div key={s.id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '10px', textAlign: 'center', background: '#f8f9fa', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <div style={{ fontSize: '40px' }}>🎓</div>
          <h3 style={{ margin: '10px 0' }}>{s.name}</h3>
          <p style={{ color: '#3498db', fontWeight: 'bold', margin: '5px 0' }}>{s.major}</p>
          <p style={{ color: '#666', fontSize: '14px' }}>Year: {s.year}</p>
        </div>
      ))}
    </div>
  </div>
);

// --- 2. Student List Component (Table) ---
const StudentList = ({ students }) => (
  <div style={{ padding: '20px' }}>
    <h2 style={{ color: '#2c3e50' }}>Student Directory</h2>
    <table border="1" cellPadding="12" style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
      <thead style={{ background: '#2c3e50', color: 'white' }}>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Major</th>
          <th>Year</th>
        </tr>
      </thead>
      <tbody>
        {students.map(s => (
          <tr key={s.id} style={{ textAlign: 'center' }}>
            <td>{s.id}</td>
            <td style={{ textAlign: 'left' }}>{s.name}</td>
            <td>{s.major}</td>
            <td>{s.year}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

// --- 3. Add Student Component (Updated Form) ---
const AddStudent = ({ setStudents, students }) => {
  // Updated default values to match your requirements
  const [form, setForm] = useState({ name: '', major: 'Computer Science', year: '1st Year' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newStudent = { ...form, id: students.length + 1 };
    setStudents([...students, newStudent]);
    alert(`Successfully enrolled ${form.name} in ${form.major}`);
    setForm({ name: '', major: 'Computer Science', year: '1st Year' }); // Reset form
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ color: '#2c3e50' }}>Enroll New Student</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '400px', background: '#fff', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
        
        <div>
          <label>Full Name:</label>
          <input 
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
            placeholder="Enter name" 
            value={form.name} 
            onChange={(e) => setForm({...form, name: e.target.value})} 
            required 
          />
        </div>

        <div>
          <label>Department / Major:</label>
          <select 
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
            value={form.major} 
            onChange={(e) => setForm({...form, major: e.target.value})}
          >
            <option value="Computer Science">Computer Science</option>
            <option value="Software Engineering">Software Engineering</option>
            <option value="Civil Engineering">Civil Engineering</option>
            <option value="Mechanical Engineering">Mechanical Engineering</option>
          </select>
        </div>

        <div>
          <label>Academic Year:</label>
          <select 
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
            value={form.year} 
            onChange={(e) => setForm({...form, year: e.target.value})}
          >
            <option value="1st Year">1st Year</option>
            <option value="2nd Year">2nd Year</option>
            <option value="3rd Year">3rd Year</option>
            <option value="4th Year">4th Year</option>
          </select>
        </div>

        <button type="submit" style={{ background: '#27ae60', color: 'white', padding: '12px', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>
          Register Student
        </button>
      </form>
    </div>
  );
};

// --- MAIN APP (State Container) ---
export default function App() {
  // Initial data updated to match your new fields
  const [students, setStudents] = useState([
    { id: 1, name: "Ali Khan", major: "Software Engineering", year: "3rd Year" },
    { id: 2, name: "Sara Ahmed", major: "Mechanical Engineering", year: "1st Year" }
  ]);

  return (
    <Router>
      <nav style={{ background: '#2c3e50', padding: '15px', display: 'flex', gap: '20px', boxShadow: '0 2px 5px rgba(0,0,0,0.2)' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Dashboard</Link>
        <Link to="/list" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Student List</Link>
        <Link to="/add" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Add Student</Link>
      </nav>

      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <Routes>
          <Route path="/" element={<Dashboard students={students} />} />
          <Route path="/list" element={<StudentList students={students} />} />
          <Route path="/add" element={<AddStudent setStudents={setStudents} students={students} />} />
        </Routes>
      </div>
    </Router>
  );
}