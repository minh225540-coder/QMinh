import { useState, useEffect } from 'react';

function App() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({ studentId: '', name: '', email: '' });

  const fetchStudents = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/students');
      const data = await res.json();
      setStudents(data);
    } catch (err) {
      console.error("Lỗi lấy danh sách sinh viên:", err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setFormData({ studentId: '', name: '', email: '' });
        fetchStudents();
      } else {
        const errData = await res.json();
        alert(errData.message || 'Lỗi thêm sinh viên');
      }
    } catch (err) {
      console.error("Lỗi gửi request:", err);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Quản lý Sinh viên</h2>
      
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <input 
          type="text" 
          placeholder="MSSV" 
          value={formData.studentId} 
          onChange={(e) => setFormData({...formData, studentId: e.target.value})} 
          required 
        />
        <input 
          type="text" 
          placeholder="Họ tên" 
          value={formData.name} 
          onChange={(e) => setFormData({...formData, name: e.target.value})} 
          required 
        />
        <input 
          type="email" 
          placeholder="Email" 
          value={formData.email} 
          onChange={(e) => setFormData({...formData, email: e.target.value})} 
          required 
        />
        <button type="submit">Thêm Sinh Viên</button>
      </form>

      <h3>Danh sách Sinh viên</h3>
      <ul>
        {students.map((s) => (
          <li key={s._id}>
            <strong>{s.studentId}</strong> - {s.name} ({s.email})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;