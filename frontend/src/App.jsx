import { useState, useRef } from 'react';
import { BrowserRouter, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import SchedulePage from './pages/SchedulePage';
import ParentsPage from './pages/ParentsPage';
import StudentsPage from './pages/StudentsPage';
import SubscriptionsPage from './pages/SubscriptionsPage';

function App() {
  const [alert, setAlert] = useState(null);
  const timeoutRef = useRef(null);

  const showAlert = (type, message) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setAlert({ type, message });
    timeoutRef.current = setTimeout(() => {
      setAlert(null);
      timeoutRef.current = null;
    }, 4000);
  };

  return (
    <BrowserRouter>
      <div className="container">
        <header>
          <h1>TeenUp</h1>
        </header>

        {alert && (
          <div className={`alert alert-${alert.type}`}>{alert.message}</div>
        )}

        <nav className="tabs">
          <NavLink to="/schedule" className={({ isActive }) => `tab ${isActive ? 'active' : ''}`}>
            Lịch học
          </NavLink>
          <NavLink to="/parents" className={({ isActive }) => `tab ${isActive ? 'active' : ''}`}>
            Phụ huynh
          </NavLink>
          <NavLink to="/students" className={({ isActive }) => `tab ${isActive ? 'active' : ''}`}>
            Học sinh
          </NavLink>
          <NavLink to="/subscriptions" className={({ isActive }) => `tab ${isActive ? 'active' : ''}`}>
            Gói học
          </NavLink>
        </nav>

        <Routes>
          <Route path="/" element={<Navigate to="/schedule" replace />} />
          <Route path="/schedule" element={<SchedulePage showAlert={showAlert} />} />
          <Route path="/parents" element={<ParentsPage showAlert={showAlert} />} />
          <Route path="/students" element={<StudentsPage showAlert={showAlert} />} />
          <Route path="/subscriptions" element={<SubscriptionsPage showAlert={showAlert} />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
