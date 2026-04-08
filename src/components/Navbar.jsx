import { memo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser, selectCurrentUser } from "../store/slices/authSlice";

const Navbar = memo(function Navbar() {
  const dispatch = useDispatch();
  const currentUser = useSelector(selectCurrentUser);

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
          onClick={() => dispatch(logoutUser())}
        >
          Logout
        </button>
      </div>
    </header>
  );
});

export default Navbar;
