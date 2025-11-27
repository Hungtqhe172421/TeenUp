import { useState } from 'react';

function StudentForm({ students, parents, onSubmit }) {
  const [form, setForm] = useState({
    name: '',
    dob: '',
    gender: 'male',
    current_grade: '',
    parent_id: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.dob || !form.current_grade || !form.parent_id) return;
    onSubmit(form);
    setForm({ name: '', dob: '', gender: 'male', current_grade: '', parent_id: '' });
  };

  return (
    <div>
      <div className="card">
        <h2>Thêm Học Sinh</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Họ tên</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Ngày sinh</label>
              <input
                type="date"
                value={form.dob}
                onChange={(e) => setForm({ ...form, dob: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Giới tính</label>
              <select
                value={form.gender}
                onChange={(e) => setForm({ ...form, gender: e.target.value })}
              >
                <option value="male">Nam</option>
                <option value="female">Nữ</option>
              </select>
            </div>
            <div className="form-group">
              <label>Lớp</label>
              <input
                type="number"
                min="1"
                max="12"
                value={form.current_grade}
                onChange={(e) => setForm({ ...form, current_grade: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Phụ huynh</label>
              <select
                value={form.parent_id}
                onChange={(e) => setForm({ ...form, parent_id: e.target.value })}
              >
                <option value="">-- Chọn --</option>
                {parents.map((parent) => (
                  <option key={parent._id} value={parent._id}>
                    {parent.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>
            Tạo
          </button>
        </form>
      </div>

      <div className="card">
        <h2>Danh Sách Học Sinh ({students.length})</h2>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Họ tên</th>
                <th>Ngày sinh</th>
                <th>Giới tính</th>
                <th>Lớp</th>
                <th>Phụ huynh</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student._id}>
                  <td>{student.name}</td>
                  <td>{new Date(student.dob).toLocaleDateString('vi-VN')}</td>
                  <td>{student.gender === 'male' ? 'Nam' : 'Nữ'}</td>
                  <td>{student.current_grade}</td>
                  <td>{student.parent_id?.name || '-'}</td>
                </tr>
              ))}
              {students.length === 0 && (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
                    Chưa có dữ liệu
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default StudentForm;
