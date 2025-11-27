import { useState } from 'react';

const DAYS = [
  { key: 'monday', label: 'T2' },
  { key: 'tuesday', label: 'T3' },
  { key: 'wednesday', label: 'T4' },
  { key: 'thursday', label: 'T5' },
  { key: 'friday', label: 'T6' },
  { key: 'saturday', label: 'T7' },
  { key: 'sunday', label: 'CN' }
];

function ClassSchedule({ classes, students, onRegister }) {
  const [showModal, setShowModal] = useState(false);
  const [selectedClass, setSelectedClass] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState('');

  const getClassesByDay = (day) => classes.filter((c) => c.day_of_week === day);

  const handleRegisterClick = (cls) => {
    setSelectedClass(cls);
    setSelectedStudent('');
    setShowModal(true);
  };

  const handleConfirmRegister = () => {
    if (selectedClass && selectedStudent) {
      onRegister(selectedClass._id, selectedStudent);
      setShowModal(false);
    }
  };

  return (
    <div>
      <div className="card">
        <h2>Lịch Học</h2>
        <div className="schedule-grid">
          {DAYS.map((day) => (
            <div key={day.key} className="day-column">
              <div className="day-header">{day.label}</div>
              {getClassesByDay(day.key).map((cls) => (
                <div key={cls._id} className="class-card">
                  <h4>{cls.name}</h4>
                  <p>{cls.time_slot}</p>
                  <p>{cls.teacher_name}</p>
                  <p>{cls.current_students || 0}/{cls.max_students}</p>
                  <button 
                    className="btn btn-success btn-sm" 
                    style={{ width: '100%', marginTop: '0.25rem' }}
                    onClick={() => handleRegisterClick(cls)}
                    disabled={(cls.current_students || 0) >= cls.max_students}
                  >
                    {(cls.current_students || 0) >= cls.max_students ? 'Đầy' : 'Đăng ký'}
                  </button>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Đăng ký: {selectedClass?.name}</h3>
            <p style={{ marginBottom: '1rem', color: '#666' }}>
              {selectedClass?.time_slot} - {DAYS.find(d => d.key === selectedClass?.day_of_week)?.label}
            </p>
            
            <div className="form-group">
              <label>Học sinh</label>
              <select
                value={selectedStudent}
                onChange={(e) => setSelectedStudent(e.target.value)}
              >
                <option value="">-- Chọn --</option>
                {students.map((student) => (
                  <option key={student._id} value={student._id}>
                    {student.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="modal-actions">
              <button className="btn btn-cancel" onClick={() => setShowModal(false)}>Hủy</button>
              <button 
                className="btn btn-success" 
                onClick={handleConfirmRegister}
                disabled={!selectedStudent}
              >
                Đăng ký
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ClassSchedule;
