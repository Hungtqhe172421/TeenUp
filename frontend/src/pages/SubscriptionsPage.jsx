import { useState, useEffect } from 'react';
import { api } from '../api/api';
import SubscriptionForm from '../components/SubscriptionForm';
import SubscriptionList from '../components/SubscriptionList';

function SubscriptionsPage({ showAlert }) {
  const [subscriptions, setSubscriptions] = useState([]);
  const [students, setStudents] = useState([]);

  const loadData = async () => {
    const [sub, s] = await Promise.all([api.getSubscriptions(), api.getStudents()]);
    setSubscriptions(Array.isArray(sub) ? sub : []);
    setStudents(Array.isArray(s) ? s : []);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateSubscription = async (data) => {
    const result = await api.createSubscription(data);
    if (result.error) {
      showAlert('error', result.error);
    } else {
      showAlert('success', 'Tạo gói học thành công');
      loadData();
    }
  };

  const handleUseSession = async (subId) => {
    const result = await api.useSession(subId);
    if (result.error) {
      showAlert('error', result.error);
    } else {
      showAlert('success', 'Đã sử dụng 1 buổi');
      loadData();
    }
  };

  return (
    <div>
      <SubscriptionForm students={students} onSubmit={handleCreateSubscription} />
      <SubscriptionList 
        subscriptions={subscriptions} 
        onUseSession={handleUseSession} 
      />
    </div>
  );
}

export default SubscriptionsPage;
