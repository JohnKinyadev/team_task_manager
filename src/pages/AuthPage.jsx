import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import {
  clearAuthError,
  loginUser,
  registerUser,
  selectAuthError,
} from "../authSlice.js";

function AuthPage() {
  const [mode, setMode] = useState("login");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const error = useSelector(selectAuthError);

  const redirectTarget = location.state?.from?.pathname || "/dashboard";

  const handleModeChange = (nextMode) => {
    dispatch(clearAuthError());
    setMode(nextMode);
  };

  const handleSubmit = (values) => {
    if (mode === "login") {
      dispatch(loginUser(values));
    } else {
      dispatch(registerUser(values));
    }
  };

  const handleSuccess = () => {
    navigate(redirectTarget, { replace: true });
  };

  return (
    <main className="auth-shell">
      <section className="hero-card">
        <p className="eyebrow">Stay Organized</p>
        <h1>Manage your tasks in one simple workspace.</h1>
        <p className="hero-copy">
          Plan what needs attention, update progress quickly, and keep your
          important work within reach.
        </p>
        <div className="hero-points">
          <span>Create tasks in seconds</span>
          <span>Track progress clearly</span>
          <span>Pick up where you left off</span>
        </div>
      </section>

      <AuthForm
        mode={mode}
        error={error}
        onModeChange={handleModeChange}
        onSubmit={handleSubmit}
        onSuccess={handleSuccess}
      />
    </main>
  );
}

export default AuthPage;
