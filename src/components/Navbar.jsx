import { useDispatch, useSelector } from "react-redux";
import { logoutUser, selectCurrentUser } from "../authSlice.js";

function Navbar() {
  const dispatch = useDispatch();
  const currentUser = useSelector(selectCurrentUser);

  return (
    <header className="navbar">
      <div>
        <p className="eyebrow">TaskFlow</p>
        <h1>Your Workspace</h1>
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
}

export default Navbar;
