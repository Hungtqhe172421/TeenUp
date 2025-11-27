import { useState, useEffect } from 'react';
import { api } from '../api/api';
import ParentForm from '../components/ParentForm';

function ParentsPage({ showAlert }) {
  const [parents, setParents] = useState([]);

  const loadData = async () => {
    const data = await api.getParents();
    setParents(Array.isArray(data) ? data : []);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateParent = async (data) => {
    const result = await api.createParent(data);
    if (result.error) {
      showAlert('error', result.error);
    } else {
      showAlert('success', 'Tạo phụ huynh thành công');
      loadData();
    }
  };

  return (
    <ParentForm parents={parents} onSubmit={handleCreateParent} />
  );
}

export default ParentsPage;
