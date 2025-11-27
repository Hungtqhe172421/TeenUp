import { useState } from 'react';

function SubscriptionForm({ students, onSubmit }) {
  const [form, setForm] = useState({
    student_id: '',
    package_name: '',
    start_date: '',
    end_date: '',
    total_sessions: ''
  });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!form.student_id || !form.package_name || !form.start_date || !form.end_date || !form.total_sessions) {
      setError('Vui lòng điền đầy đủ thông tin');
      return;
    }

    if (new Date(form.end_date) <= new Date(form.start_date)) {
      setError('Ngày kết thúc phải sau ngày bắt đầu');
      return;
    }

    onSubmit({
      ...form,
      total_sessions: parseInt(form.total_sessions)
    });
    setForm({
      student_id: '',
      package_name: '',
      start_date: '',
      end_date: '',
      total_sessions: ''
    });
  };

  return (
    <div className="card">
      <h2>Thêm Gói Học</h2>
      {error && <div className="alert alert-error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>Học sinh</label>
            <select
              value={form.student_id}
              onChange={(e) => setForm({ ...form, student_id: e.target.value })}
            >
              <option value="">-- Chọn --</option>
              {students.map((student) => (
                <option key={student._id} value={student._id}>
                  {student.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Tên gói</label>
            <input
              type="text"
              value={form.package_name}
              onChange={(e) => setForm({ ...form, package_name: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Ngày bắt đầu</label>
            <input
              type="date"
              value={form.start_date}
              onChange={(e) => setForm({ ...form, start_date: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Ngày kết thúc</label>
            <input
              type="date"
              value={form.end_date}
              onChange={(e) => setForm({ ...form, end_date: e.target.value })}
              min={form.start_date || undefined}
            />
          </div>

          <div className="form-group">
            <label>Số buổi</label>
            <input
              type="number"
              min="1"
              value={form.total_sessions}
              onChange={(e) => setForm({ ...form, total_sessions: e.target.value })}
            />
          </div>
        </div>

        <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>
          Tạo
        </button>
      </form>
    </div>
  );
}

export default SubscriptionForm;
