import { useCallback, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import AuthPage from "./pages/AuthPage";
import DashboardPage from "./pages/DashboardPage";
import ProtectedRoute from "./components/ProtectedRoute";

const starterUsers = [
  {
    id: "user-demo",
    name: "Demo User",
    email: "demo@teamflow.app",
    password: "password123",
  },
];

const starterTasks = [
  {
    id: "task-design-board",
    title: "Set up the project board",
    description: "Create the initial workflow for backlog, in progress, and done.",
    status: "Pending",
    dueDate: "",
    ownerId: "user-demo",
    ownerName: "Demo User",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "task-review-pr",
    title: "Review teammate pull request",
    description: "Leave feedback on component structure and route protection.",
    status: "Completed",
    dueDate: "",
    ownerId: "user-demo",
    ownerName: "Demo User",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

function App() {
  const [users, setUsers] = useState(starterUsers);
  const [currentUser, setCurrentUser] = useState(null);
  const [authError, setAuthError] = useState(null);
  const [tasks, setTasks] = useState(starterTasks);

  const isAuthenticated = Boolean(currentUser);

  const handleClearAuthError = useCallback(() => {
    setAuthError(null);
  }, []);

  const handleRegister = useCallback(({ name, email, password }) => {
    const existingUser = users.find(
      (user) => user.email.toLowerCase() === email.toLowerCase(),
    );

    if (existingUser) {
      setAuthError("An account with that email already exists.");
      return false;
    }

    const newUser = {
      id: crypto.randomUUID(),
      name,
      email,
      password,
    };

    setUsers((currentUsers) => [...currentUsers, newUser]);
    setCurrentUser({
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
    });
    setAuthError(null);
    return true;
  }, [users]);

  const handleLogin = useCallback(({ email, password }) => {
    const foundUser = users.find(
      (user) =>
        user.email.toLowerCase() === email.toLowerCase() &&
        user.password === password,
    );

    if (!foundUser) {
      setAuthError("Invalid email or password.");
      return false;
    }

    setCurrentUser({
      id: foundUser.id,
      name: foundUser.name,
      email: foundUser.email,
    });
    setAuthError(null);
    return true;
  }, [users]);

  const handleLogout = useCallback(() => {
    setCurrentUser(null);
    setAuthError(null);
  }, []);

  const handleCreateTask = useCallback((taskData) => {
    setTasks((currentTasks) => [
      {
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        ...taskData,
      },
      ...currentTasks,
    ]);
  }, []);

  const handleUpdateTask = useCallback((taskId, changes) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? { ...task, ...changes, updatedAt: new Date().toISOString() }
          : task,
      ),
    );
  }, []);

  const handleDeleteTask = useCallback((taskId) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId));
  }, []);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Navigate to={isAuthenticated ? "/dashboard" : "/auth"} replace />
        }
      />
      <Route
        path="/auth"
        element={
          isAuthenticated ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <AuthPage
              error={authError}
              onClearError={handleClearAuthError}
              onLogin={handleLogin}
              onRegister={handleRegister}
            />
          )
        }
      />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <DashboardPage
              currentUser={currentUser}
              onLogout={handleLogout}
              tasks={tasks}
              onCreateTask={handleCreateTask}
              onDeleteTask={handleDeleteTask}
              onUpdateTask={handleUpdateTask}
            />
          </ProtectedRoute>
        }
      />
      <Route
        path="*"
        element={
          <Navigate to={isAuthenticated ? "/dashboard" : "/auth"} replace />
        }
      />
    </Routes>
  );
}

export default App;
