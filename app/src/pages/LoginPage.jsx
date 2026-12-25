import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ApiError } from "../api/client";
import TextField from "../components/form/TextField";
import FormError from "../components/form/FormError";
import "../styles/auth-forms.css";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState(location.state?.email ?? "");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [infoMessage] = useState(
    location.state?.justRegistered ? "Account created. Please log in." : "",
  );
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    const nextFieldErrors = {};
    if (!email.trim()) nextFieldErrors.email = "Username or email is required.";
    if (!password) nextFieldErrors.password = "Password is required.";

    if (Object.keys(nextFieldErrors).length > 0) {
      setFieldErrors(nextFieldErrors);
      return;
    }

    setFieldErrors({});
    setFormError("");
    setSubmitting(true);
    try {
      await login(email, password);
      navigate("/", { replace: true });
    } catch (err) {
      if (err instanceof ApiError && Object.keys(err.fieldErrors).length > 0) {
        setFieldErrors(err.fieldErrors);
      } else if (err instanceof ApiError) {
        setFormError(err.message);
      } else {
        setFormError("Something went wrong. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="login-grid">
    <aside className="demo-guide">
      <small>PACE UNIVERSITY · STUDIO PROJECT</small>
      <h2>Try StrideFound</h2>
      <p>Enter a username or email from the table, then type the shared demo password.</p>
      <table><thead><tr><th>Username</th><th>Email</th></tr></thead>
      <tbody>{["student","faculty","admin"].map(role=><tr key={role}><td>{role}</td><td>{role}@example.test</td></tr>)}</tbody></table>
      <p className="pass">Password <strong>CampusDemo7!</strong></p>
      <p>Start as <b>student</b> and open <b>My Reports</b> to find the black wallet. Log in as <b>admin</b> to review reports.</p>
      <small>Simulated login. Use only the sample details above.</small>
    </aside>
    <div className="auth-card">
      <h2>Log in</h2>
      {infoMessage && <div className="form-info">{infoMessage}</div>}
      <FormError message={formError} />
      <form onSubmit={handleSubmit} noValidate>
        <TextField
          label="Username or email"
          name="email"
          type="text" autoComplete="off"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={fieldErrors.email}
          placeholder="student or student@example.test"
        />
        <TextField
          label="Password"
          name="password"
          type="password" autoComplete="off"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={fieldErrors.password}
          placeholder="Demo password"
        />
        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting ? "Logging in..." : "Log in"}
        </button>
      </form>
      <p className="auth-card__footer">
        New here? <Link to="/create-account">Create an account</Link>
      </p>
    </div></div>
  );
}
