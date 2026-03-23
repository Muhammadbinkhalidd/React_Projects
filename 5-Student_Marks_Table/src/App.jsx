import { useState } from 'react';

function App() {
  // 1. Static Student Data
  const initialStudents = [
    { id: 1, name: "Alice", subject: "Math", marks: 85 },
    { id: 2, name: "Bob", subject: "Science", marks: 92 },
    { id: 3, name: "Charlie", subject: "Math", marks: 78 },
    { id: 4, name: "David", subject: "English", marks: 88 },
    { id: 5, name: "Eve", subject: "Science", marks: 95 },
    { id: 6, name: "Frank", subject: "English", marks: 70 },
  ];

  // 2. States for controls
  const [filterSubject, setFilterSubject] = useState("All");
  const [sortOrder, setSortOrder] = useState("None"); // None, Asc, Desc

  // 3. Logic: Filter first, then Sort
  let displayedStudents = [...initialStudents];

  // Filter Logic
  if (filterSubject !== "All") {
    displayedStudents = displayedStudents.filter(s => s.subject === filterSubject);
  }

  // Sort Logic
  if (sortOrder === "Asc") {
    displayedStudents.sort((a, b) => a.marks - b.marks);
  } else if (sortOrder === "Desc") {
    displayedStudents.sort((a, b) => b.marks - a.marks);
  }

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Student Marks Table</h1>

      {/* Controls Container */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '20px' }}>
        
        {/* Filter Dropdown */}
        <div>
          <label>Filter by Subject: </label>
          <select value={filterSubject} onChange={(e) => setFilterSubject(e.target.value)}>
            <option value="All">All Subjects</option>
            <option value="Math">Math</option>
            <option value="Science">Science</option>
            <option value="English">English</option>
          </select>
        </div>

        {/* Sort Dropdown */}
        <div>
          <label>Sort by Marks: </label>
          <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
            <option value="None">Default</option>
            <option value="Asc">Lowest to Highest</option>
            <option value="Desc">Highest to Lowest</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead style={{ backgroundColor: '#f2f2f2' }}>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Subject</th>
            <th>Marks</th>
          </tr>
        </thead>
        <tbody>
          {displayedStudents.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.subject}</td>
              <td style={{ 
                fontWeight: 'bold', 
                color: student.marks >= 80 ? 'green' : 'black' 
              }}>
                {student.marks}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {displayedStudents.length === 0 && <p>No students found for this subject.</p>}
    </div>
  );
}

export default App;