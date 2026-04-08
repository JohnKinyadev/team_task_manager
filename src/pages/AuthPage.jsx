import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";

function AuthPage({ error, onClearError, onLogin, onRegister }) {
  const [mode, setMode] = useState("login");
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTarget = location.state?.from?.pathname || "/dashboard";

  const handleModeChange = (nextMode) => {
    onClearError();
    setMode(nextMode);
  };

  const handleSubmit = (values) => {
    const isSuccess =
      mode === "login" ? onLogin(values) : onRegister(values);

    if (isSuccess) {
      navigate(redirectTarget, { replace: true });
    }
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
          <span>Task CRUD workflow</span>
          <span>Ready for Redux integration</span>
        </div>
      </section>

      <AuthForm
        mode={mode}
        error={error}
        onModeChange={handleModeChange}
        onSubmit={handleSubmit}
      />
    </main>
  );
}

export default AuthPage;
