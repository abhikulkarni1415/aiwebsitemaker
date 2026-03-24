import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function AdminLoginPage() {
  const navigate = useNavigate();
  const { isAdmin, signInAdmin } = useAuth();
  const [loginId, setLoginId] = useState("admin");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isAdmin) {
      navigate("/admin", { replace: true });
    }
  }, [isAdmin, navigate]);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      await signInAdmin(loginId, password);
      navigate("/admin", { replace: true });
    } catch (submitError) {
      setError(submitError?.message || "Unable to sign in as admin.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="screen auth-screen">
      <section className="panel auth-panel admin-login-panel">
        <p className="eyebrow">Admin Access</p>
        <h1>Admin Login</h1>
        <p className="subtext">Use admin ID and password to access the control center.</p>

        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            <span>Admin ID</span>
            <input
              value={loginId}
              onChange={(event) => setLoginId(event.target.value)}
              autoComplete="username"
              required
            />
          </label>

          <label>
            <span>Password</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              required
            />
          </label>

          {error ? <p className="error-text">{error}</p> : null}

          <button type="submit" className="primary-button" disabled={isSubmitting}>
            {isSubmitting ? "Signing in..." : "Login as Admin"}
          </button>
        </form>

        <div className="admin-credentials-box">
          <p className="status-title">Security Note</p>
          <p className="status-line">Credentials are now verified by backend API.</p>
          <p className="status-hint">
            Configure ADMIN_LOGIN_ID and ADMIN_LOGIN_PASSWORD in backend env.
          </p>
        </div>

        <Link className="ghost-button" to="/login">Back to User Login</Link>
      </section>
    </main>
  );
}

export default AdminLoginPage;
