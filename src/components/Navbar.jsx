import { memo } from "react";

const Navbar = memo(function Navbar({ currentUser, onLogout }) {
  return (
    <header className="navbar">
      <div>
        <p className="eyebrow">Team Task Manager</p>
        <h1>Shared Dashboard</h1>
      </div>

      <div className="nav-actions">
        <div className="user-chip">
          <strong>{currentUser?.name}</strong>
          <span>{currentUser?.email}</span>
        </div>
        <button
          type="button"
          className="secondary-button"
          onClick={onLogout}
        >
          Logout
        </button>
      </div>
    </header>
  );
});

export default Navbar;
