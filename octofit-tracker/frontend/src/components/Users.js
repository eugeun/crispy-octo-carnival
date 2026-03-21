import React, { useState, useEffect } from 'react';

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const apiUrl = `https://${process.env.REACT_APP_CODESPACE_NAME}-8000.app.github.dev/api/users/`;

  useEffect(() => {
    console.log('Users: fetching from', apiUrl);
    fetch(apiUrl)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        console.log('Users: fetched data', data);
        const items = Array.isArray(data) ? data : data.results || [];
        setUsers(items);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Users: fetch error', err);
        setError(err.message);
        setLoading(false);
      });
  }, [apiUrl]);

  if (loading) return (
    <div className="container py-4 text-center">
      <div className="spinner-border text-info" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="mt-2 text-muted">Loading users...</p>
    </div>
  );

  if (error) return (
    <div className="container py-4">
      <div className="alert alert-danger d-flex align-items-center" role="alert">
        <strong>Error:&nbsp;</strong> {error}
      </div>
    </div>
  );

  return (
    <div className="container py-4">
      <div className="card octofit-card">
        <div className="card-header bg-info text-white d-flex align-items-center gap-2">
          <span style={{ fontSize: '1.2rem' }}>👤</span>
          <h4 className="mb-0">Users</h4>
          <span className="badge bg-light text-info ms-auto">{users.length} users</span>
        </div>
        <div className="card-body p-0">
          {users.length === 0 ? (
            <p className="text-muted text-center py-4">No users found.</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped table-hover mb-0">
                <thead className="table-dark">
                  <tr>
                    <th scope="col">#</th>
                    <th scope="col">Username</th>
                    <th scope="col">Email</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user, index) => (
                    <tr key={user._id || index}>
                      <td className="text-muted">{index + 1}</td>
                      <td>
                        <span className="fw-semibold">👤 {user.username}</span>
                      </td>
                      <td>
                        <a href={`mailto:${user.email}`} className="text-decoration-none">{user.email}</a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Users;
