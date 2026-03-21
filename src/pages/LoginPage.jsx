import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function LoginPage() {
  const navigate = useNavigate();
  const { signIn, signUp, user } = useAuth();
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      navigate("/dashboard", { replace: true });
    }
  }, [navigate, user]);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      if (isRegisterMode) {
        await signUp(email, password);
      } else {
        await signIn(email, password);
      }

      navigate("/dashboard", { replace: true });
    } catch (submitError) {
      setError(submitError?.message || "Authentication failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="screen auth-screen">
      <section className="panel auth-panel">
        <p className="eyebrow">AI Website Maker</p>
        <h1>{isRegisterMode ? "Create Your Account" : "Welcome Back"}</h1>
        <p className="subtext">
          Log in to access your dashboard and generate static websites from business details.
        </p>

        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            <span>Email</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              required
            />
          </label>

          <label>
            <span>Password</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete={isRegisterMode ? "new-password" : "current-password"}
              minLength={6}
              required
            />
          </label>

          {error ? <p className="error-text">{error}</p> : null}

          <button type="submit" className="primary-button" disabled={isSubmitting}>
            {isSubmitting
              ? "Please wait..."
              : isRegisterMode
                ? "Create Account"
                : "Log In"}
          </button>
        </form>

        <button
          type="button"
          className="ghost-button"
          onClick={() => setIsRegisterMode((current) => !current)}
        >
          {isRegisterMode
            ? "Already have an account? Log in"
            : "Need an account? Register"}
        </button>
      </section>
    </main>
  );
}

export default LoginPage;
