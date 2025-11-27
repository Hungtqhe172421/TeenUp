function SubscriptionList({ subscriptions, onUseSession }) {
  return (
    <div className="card">
      <h2>Danh Sách Gói Học ({subscriptions.length})</h2>
      
      {subscriptions.length === 0 ? (
        <p style={{ color: '#666', textAlign: 'center', padding: '1rem' }}>
          Chưa có dữ liệu
        </p>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Gói</th>
                <th>Học sinh</th>
                <th>Thời gian</th>
                <th>Buổi học</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {subscriptions.map((sub) => {
                const remaining = sub.total_sessions - sub.used_sessions;
                return (
                  <tr key={sub._id}>
                    <td>{sub.package_name}</td>
                    <td>{sub.student_id?.name || '-'}</td>
                    <td>
                      {new Date(sub.start_date).toLocaleDateString('vi-VN')} - {new Date(sub.end_date).toLocaleDateString('vi-VN')}
                    </td>
                    <td>{sub.used_sessions}/{sub.total_sessions} (còn {remaining})</td>
                    <td>
                      <button 
                        className="btn btn-primary btn-sm"
                        onClick={() => onUseSession(sub._id)}
                        disabled={remaining <= 0}
                      >
                        {remaining <= 0 ? 'Hết' : 'Dùng 1'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default SubscriptionList;
