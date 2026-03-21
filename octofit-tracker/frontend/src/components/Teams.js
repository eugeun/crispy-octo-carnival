import React, { useState, useEffect } from 'react';

function Teams() {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const apiUrl = `https://${process.env.REACT_APP_CODESPACE_NAME}-8000.app.github.dev/api/teams/`;

  useEffect(() => {
    console.log('Teams: fetching from', apiUrl);
    fetch(apiUrl)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        console.log('Teams: fetched data', data);
        const items = Array.isArray(data) ? data : data.results || [];
        setTeams(items);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Teams: fetch error', err);
        setError(err.message);
        setLoading(false);
      });
  }, [apiUrl]);

  if (loading) return (
    <div className="container py-4 text-center">
      <div className="spinner-border text-success" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="mt-2 text-muted">Loading teams...</p>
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
        <div className="card-header bg-success text-white d-flex align-items-center gap-2">
          <span style={{ fontSize: '1.2rem' }}>🏆</span>
          <h4 className="mb-0">Teams</h4>
          <span className="badge bg-light text-success ms-auto">{teams.length} teams</span>
        </div>
        <div className="card-body p-0">
          {teams.length === 0 ? (
            <p className="text-muted text-center py-4">No teams found.</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped table-hover mb-0">
                <thead className="table-dark">
                  <tr>
                    <th scope="col">#</th>
                    <th scope="col">Team Name</th>
                    <th scope="col">Members</th>
                  </tr>
                </thead>
                <tbody>
                  {teams.map((team, index) => {
                    const members = Array.isArray(team.members) ? team.members : [];
                    return (
                      <tr key={team._id || index}>
                        <td className="text-muted">{index + 1}</td>
                        <td><span className="fw-semibold">{team.name}</span></td>
                        <td>
                          {members.length > 0
                            ? members.map((m, i) => (
                                <span key={i} className="badge bg-success bg-opacity-10 text-success me-1">{m}</span>
                              ))
                            : <span className="text-muted">No members</span>
                          }
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Teams;
