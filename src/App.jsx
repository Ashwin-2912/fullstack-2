import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>Academic Conference Management System</h1>

      {/* USER SECTION */}
      <div className="card">
        <h2>Participant Panel</h2>

        <input placeholder="Paper Title" />
        <input type="file" />
        <button>Submit Paper</button>

        <br /><br />

        <button>Register for Conference</button>

        <h3>Conference Schedule</h3>
        <p>AI Session — 10 AM</p>
        <p>ML Session — 12 PM</p>
      </div>

      {/* ADMIN SECTION */}
      <div className="card admin">
        <h2>Admin Panel</h2>

        <h3>Manage Submissions</h3>
        <p>Paper 1 — Pending</p>
        <p>Paper 2 — Accepted</p>

        <h3>Peer Review</h3>
        <button>Assign Reviewer</button>

        <h3>Schedule Management</h3>
        <input placeholder="Session Name" />
        <button>Add Session</button>
      </div>
    </div>
  );
}

export default App;