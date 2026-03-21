import React, { useState, useEffect } from 'react';

function Activities() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const apiUrl = `https://${process.env.REACT_APP_CODESPACE_NAME}-8000.app.github.dev/api/activities/`;

  useEffect(() => {
    console.log('Activities: fetching from', apiUrl);
    fetch(apiUrl)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        console.log('Activities: fetched data', data);
        const items = Array.isArray(data) ? data : data.results || [];
        setActivities(items);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Activities: fetch error', err);
        setError(err.message);
        setLoading(false);
      });
  }, [apiUrl]);

  if (loading) return (
    <div className="container py-4 text-center">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="mt-2 text-muted">Loading activities...</p>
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
        <div className="card-header bg-primary text-white d-flex align-items-center gap-2">
          <span style={{ fontSize: '1.2rem' }}>🏃</span>
          <h4 className="mb-0">Activities</h4>
          <span className="badge bg-light text-primary ms-auto">{activities.length} records</span>
        </div>
        <div className="card-body p-0">
          {activities.length === 0 ? (
            <p className="text-muted text-center py-4">No activities found.</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped table-hover mb-0">
                <thead className="table-dark">
                  <tr>
                    <th scope="col">#</th>
                    <th scope="col">User</th>
                    <th scope="col">Activity Type</th>
                    <th scope="col">Duration (min)</th>
                    <th scope="col">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {activities.map((activity, index) => (
                    <tr key={activity._id || index}>
                      <td className="text-muted">{index + 1}</td>
                      <td><span className="fw-semibold">{activity.user}</span></td>
                      <td><span className="badge bg-primary bg-opacity-10 text-primary">{activity.activity_type}</span></td>
                      <td>{activity.duration}</td>
                      <td>{activity.date}</td>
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

export default Activities;
