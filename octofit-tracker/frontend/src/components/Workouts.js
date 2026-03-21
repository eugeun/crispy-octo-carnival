import React, { useState, useEffect } from 'react';

function Workouts() {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const apiUrl = `https://${process.env.REACT_APP_CODESPACE_NAME}-8000.app.github.dev/api/workouts/`;

  useEffect(() => {
    console.log('Workouts: fetching from', apiUrl);
    fetch(apiUrl)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        console.log('Workouts: fetched data', data);
        const items = Array.isArray(data) ? data : data.results || [];
        setWorkouts(items);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Workouts: fetch error', err);
        setError(err.message);
        setLoading(false);
      });
  }, [apiUrl]);

  if (loading) return (
    <div className="container py-4 text-center">
      <div className="spinner-border text-secondary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="mt-2 text-muted">Loading workouts...</p>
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
        <div className="card-header bg-secondary text-white d-flex align-items-center gap-2">
          <span style={{ fontSize: '1.2rem' }}>💪</span>
          <h4 className="mb-0">Workouts</h4>
          <span className="badge bg-light text-secondary ms-auto">{workouts.length} workouts</span>
        </div>
        <div className="card-body p-0">
          {workouts.length === 0 ? (
            <p className="text-muted text-center py-4">No workouts found.</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped table-hover mb-0">
                <thead className="table-dark">
                  <tr>
                    <th scope="col">#</th>
                    <th scope="col">Workout Name</th>
                    <th scope="col">Description</th>
                  </tr>
                </thead>
                <tbody>
                  {workouts.map((workout, index) => (
                    <tr key={workout._id || index}>
                      <td className="text-muted">{index + 1}</td>
                      <td><span className="fw-semibold">{workout.name}</span></td>
                      <td className="text-muted">{workout.description}</td>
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

export default Workouts;
