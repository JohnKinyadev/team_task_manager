import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import {
  clearAuthError,
  loginUser,
  registerUser,
  selectAuthError,
} from "../store/slices/authSlice";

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
        <p className="eyebrow">Collaborative Workflows</p>
        <h1>Keep every teammate aligned on the work that matters.</h1>
        <p className="hero-copy">
          Sign in to manage shared tasks, track progress, and keep your team
          moving from backlog to done.
        </p>
        <div className="hero-points">
          <span>Protected dashboard</span>
          <span>Redux-powered state</span>
          <span>Persistent task storage</span>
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
