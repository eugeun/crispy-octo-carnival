import React, { useState, useEffect } from 'react';

const rankBadgeClass = (index) => {
  if (index === 0) return 'rank-badge gold';
  if (index === 1) return 'rank-badge silver';
  if (index === 2) return 'rank-badge bronze';
  return 'rank-badge';
};

function Leaderboard() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const apiUrl = `https://${process.env.REACT_APP_CODESPACE_NAME}-8000.app.github.dev/api/leaderboard/`;

  useEffect(() => {
    console.log('Leaderboard: fetching from', apiUrl);
    fetch(apiUrl)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        console.log('Leaderboard: fetched data', data);
        const items = Array.isArray(data) ? data : data.results || [];
        setEntries(items);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Leaderboard: fetch error', err);
        setError(err.message);
        setLoading(false);
      });
  }, [apiUrl]);

  if (loading) return (
    <div className="container py-4 text-center">
      <div className="spinner-border text-warning" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="mt-2 text-muted">Loading leaderboard...</p>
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
        <div className="card-header bg-warning text-dark d-flex align-items-center gap-2">
          <span style={{ fontSize: '1.2rem' }}>📊</span>
          <h4 className="mb-0">Leaderboard</h4>
          <span className="badge bg-dark text-warning ms-auto">{entries.length} players</span>
        </div>
        <div className="card-body p-0">
          {entries.length === 0 ? (
            <p className="text-muted text-center py-4">No leaderboard data found.</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-dark">
                  <tr>
                    <th scope="col">Rank</th>
                    <th scope="col">User</th>
                    <th scope="col">Score</th>
                  </tr>
                </thead>
                <tbody>
                  {entries.map((entry, index) => (
                    <tr key={entry._id || index} className={index < 3 ? 'table-warning' : ''}>
                      <td>
                        <span className={rankBadgeClass(index)}>{index + 1}</span>
                      </td>
                      <td><span className="fw-semibold">{entry.user}</span></td>
                      <td><span className="badge bg-success fs-6">{entry.score}</span></td>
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

export default Leaderboard;
