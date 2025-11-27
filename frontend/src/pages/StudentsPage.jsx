import { useState, useEffect } from 'react';
import { api } from '../api/api';
import StudentForm from '../components/StudentForm';

function StudentsPage({ showAlert }) {
  const [students, setStudents] = useState([]);
  const [parents, setParents] = useState([]);

  const loadData = async () => {
    const [s, p] = await Promise.all([api.getStudents(), api.getParents()]);
    setStudents(Array.isArray(s) ? s : []);
    setParents(Array.isArray(p) ? p : []);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateStudent = async (data) => {
    const result = await api.createStudent(data);
    if (result.error) {
      showAlert('error', result.error);
    } else {
      showAlert('success', 'Tạo học sinh thành công');
      loadData();
    }
  };

  return (
    <StudentForm 
      students={students} 
      parents={parents} 
      onSubmit={handleCreateStudent} 
    />
  );
}

export default StudentsPage;
