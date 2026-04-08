import { memo, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { selectIsAuthenticated } from "../store/slices/authSlice";

const initialValues = {
  name: "",
  email: "",
  password: "",
};

const AuthForm = memo(function AuthForm({
  mode,
  error,
  onModeChange,
  onSubmit,
  onSuccess,
}) {
  const [formValues, setFormValues] = useState(initialValues);
  const isAuthenticated = useSelector(selectIsAuthenticated);

  useEffect(() => {
    if (isAuthenticated) {
      onSuccess();
      setFormValues(initialValues);
    }
  }, [isAuthenticated, onSuccess]);

  useEffect(() => {
    setFormValues(initialValues);
  }, [mode]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(formValues);
  };

  return (
    <section className="panel auth-panel">
      <div className="tabs">
        <button
          type="button"
          className={mode === "login" ? "tab active" : "tab"}
          onClick={() => onModeChange("login")}
        >
          Login
        </button>
        <button
          type="button"
          className={mode === "register" ? "tab active" : "tab"}
          onClick={() => onModeChange("register")}
        >
          Register
        </button>
      </div>

      <div className="form-header">
        <h2>{mode === "login" ? "Welcome back" : "Create your account"}</h2>
        <p>
          {mode === "login"
            ? "Use the demo account: demo@teamflow.app / password123"
            : "Your account will be stored locally for this project demo."}
        </p>
      </div>

      <form className="form-grid" onSubmit={handleSubmit}>
        {mode === "register" && (
          <label className="field">
            <span>Full Name</span>
            <input
              name="name"
              type="text"
              placeholder="Amina Otieno"
              value={formValues.name}
              onChange={handleChange}
              required
            />
          </label>
        )}

        <label className="field">
          <span>Email</span>
          <input
            name="email"
            type="email"
            placeholder="you@example.com"
            value={formValues.email}
            onChange={handleChange}
            required
          />
        </label>

        <label className="field">
          <span>Password</span>
          <input
            name="password"
            type="password"
            placeholder="Enter your password"
            value={formValues.password}
            onChange={handleChange}
            required
            minLength={6}
          />
        </label>

        {error ? <p className="form-error">{error}</p> : null}

        <button className="primary-button" type="submit">
          {mode === "login" ? "Login to Dashboard" : "Create Account"}
        </button>
      </form>
    </section>
  );
});

export default AuthForm;
