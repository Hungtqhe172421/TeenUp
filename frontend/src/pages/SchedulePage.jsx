import { useState, useEffect } from 'react';
import { api } from '../api/api';
import ClassForm from '../components/ClassForm';
import ClassSchedule from '../components/ClassSchedule';

function SchedulePage({ showAlert }) {
  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);

  const loadData = async () => {
    const [c, s] = await Promise.all([api.getClasses(), api.getStudents()]);
    setClasses(Array.isArray(c) ? c : []);
    setStudents(Array.isArray(s) ? s : []);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateClass = async (data) => {
    const result = await api.createClass(data);
    if (result.error) {
      showAlert('error', result.error);
    } else {
      showAlert('success', 'Tạo lớp học thành công');
      loadData();
    }
  };

  const handleRegister = async (classId, studentId) => {
    const result = await api.registerStudent(classId, studentId);
    if (result.error) {
      showAlert('error', result.error);
    } else {
      showAlert('success', 'Đăng ký thành công');
      loadData();
    }
  };

  return (
    <div>
      <ClassForm onSubmit={handleCreateClass} />
      <ClassSchedule 
        classes={classes} 
        students={students}
        onRegister={handleRegister}
      />
    </div>
  );
}

export default SchedulePage;
