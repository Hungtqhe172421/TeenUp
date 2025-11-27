const API_BASE = '/api';

async function handleResponse(res) {
  const data = await res.json();
  if (!res.ok) {
    return { error: data.error || 'Có lỗi xảy ra' };
  }
  return data;
}

export const api = {
  // Parents
  async getParents() {
    try {
      const res = await fetch(`${API_BASE}/parents`);
      return handleResponse(res);
    } catch (err) {
      return { error: 'Lỗi kết nối' };
    }
  },
  
  async getParent(id) {
    try {
      const res = await fetch(`${API_BASE}/parents/${id}`);
      return handleResponse(res);
    } catch (err) {
      return { error: 'Lỗi kết nối' };
    }
  },
  
  async createParent(data) {
    try {
      const res = await fetch(`${API_BASE}/parents`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      return handleResponse(res);
    } catch (err) {
      return { error: 'Lỗi kết nối' };
    }
  },

  // Students
  async getStudents() {
    try {
      const res = await fetch(`${API_BASE}/students`);
      return handleResponse(res);
    } catch (err) {
      return { error: 'Lỗi kết nối' };
    }
  },
  
  async getStudent(id) {
    try {
      const res = await fetch(`${API_BASE}/students/${id}`);
      return handleResponse(res);
    } catch (err) {
      return { error: 'Lỗi kết nối' };
    }
  },
  
  async createStudent(data) {
    try {
      const res = await fetch(`${API_BASE}/students`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      return handleResponse(res);
    } catch (err) {
      return { error: 'Lỗi kết nối' };
    }
  },

  // Classes
  async getClasses(day = null) {
    try {
      const url = day ? `${API_BASE}/classes?day=${day}` : `${API_BASE}/classes`;
      const res = await fetch(url);
      return handleResponse(res);
    } catch (err) {
      return { error: 'Lỗi kết nối' };
    }
  },
  
  async createClass(data) {
    try {
      const res = await fetch(`${API_BASE}/classes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      return handleResponse(res);
    } catch (err) {
      return { error: 'Lỗi kết nối' };
    }
  },
  
  async registerStudent(classId, studentId) {
    try {
      const res = await fetch(`${API_BASE}/classes/${classId}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ student_id: studentId })
      });
      return handleResponse(res);
    } catch (err) {
      return { error: 'Lỗi kết nối' };
    }
  },

  // Subscriptions
  async getSubscriptions(studentId = null) {
    try {
      const url = studentId 
        ? `${API_BASE}/subscriptions?student_id=${studentId}` 
        : `${API_BASE}/subscriptions`;
      const res = await fetch(url);
      return handleResponse(res);
    } catch (err) {
      return { error: 'Lỗi kết nối' };
    }
  },
  
  async createSubscription(data) {
    try {
      const res = await fetch(`${API_BASE}/subscriptions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      return handleResponse(res);
    } catch (err) {
      return { error: 'Lỗi kết nối' };
    }
  },
  
  async useSession(id) {
    try {
      const res = await fetch(`${API_BASE}/subscriptions/${id}/use`, {
        method: 'PATCH'
      });
      return handleResponse(res);
    } catch (err) {
      return { error: 'Lỗi kết nối' };
    }
  }
};
