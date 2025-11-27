import { useState } from 'react';

const DAYS = [
  { key: 'monday', label: 'Thứ 2' },
  { key: 'tuesday', label: 'Thứ 3' },
  { key: 'wednesday', label: 'Thứ 4' },
  { key: 'thursday', label: 'Thứ 5' },
  { key: 'friday', label: 'Thứ 6' },
  { key: 'saturday', label: 'Thứ 7' },
  { key: 'sunday', label: 'Chủ nhật' }
];

function ClassForm({ onSubmit }) {
  const [form, setForm] = useState({
    name: '',
    subject: '',
    day_of_week: 'monday',
    start_time: '',
    end_time: '',
    teacher_name: '',
    max_students: ''
  });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!form.name || !form.subject || !form.start_time || !form.end_time || !form.teacher_name || !form.max_students) {
      setError('Vui lòng điền đầy đủ thông tin');
      return;
    }

    if (form.end_time <= form.start_time) {
      setError('Giờ kết thúc phải sau giờ bắt đầu');
      return;
    }

    const time_slot = `${form.start_time}-${form.end_time}`;
    
    onSubmit({
      name: form.name,
      subject: form.subject,
      day_of_week: form.day_of_week,
      time_slot,
      teacher_name: form.teacher_name,
      max_students: parseInt(form.max_students)
    });

    setForm({
      name: '',
      subject: '',
      day_of_week: 'monday',
      start_time: '',
      end_time: '',
      teacher_name: '',
      max_students: ''
    });
  };

  return (
    <div className="card">
      <h2>Thêm Lớp Học</h2>
      {error && <div className="alert alert-error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>Tên lớp</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Môn</label>
            <input
              type="text"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Ngày</label>
            <select
              value={form.day_of_week}
              onChange={(e) => setForm({ ...form, day_of_week: e.target.value })}
            >
              {DAYS.map((day) => (
                <option key={day.key} value={day.key}>{day.label}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Giờ bắt đầu</label>
            <input
              type="time"
              value={form.start_time}
              onChange={(e) => setForm({ ...form, start_time: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Giờ kết thúc</label>
            <input
              type="time"
              value={form.end_time}
              onChange={(e) => setForm({ ...form, end_time: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Giáo viên</label>
            <input
              type="text"
              value={form.teacher_name}
              onChange={(e) => setForm({ ...form, teacher_name: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Sĩ số</label>
            <input
              type="number"
              min="1"
              value={form.max_students}
              onChange={(e) => setForm({ ...form, max_students: e.target.value })}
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

export default ClassForm;
