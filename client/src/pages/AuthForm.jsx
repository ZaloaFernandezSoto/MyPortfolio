// Sign in and Sign up forms.
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PageHeader from "../components/PageHeader.jsx";
import { useAuth } from "../auth.jsx";
import { api } from "../api.js";

export default function AuthForm({ isSignup = false }) {
  const { signin } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const title = isSignup ? "Sign up" : "Sign in";

  const submit = async (event) => {
    event.preventDefault();
    try {
      if (isSignup) await api("/api/users", "POST", values);
      await signin({ email: values.email, password: values.password });
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <PageHeader title={title} intro="Access the portfolio with your account." />
      <section className="section">
        <div className="container narrow">
          <form className="contact-form" onSubmit={submit}>
            {(isSignup ? ["name", "email", "password"] : ["email", "password"]).map((f) => (
              <div className="form-field" key={f}>
                <label htmlFor={f}>{f[0].toUpperCase() + f.slice(1)}</label>
                <input id={f} type={f === "name" ? "text" : f} value={values[f]} required
                  minLength={f === "password" ? 6 : undefined}
                  onChange={(e) => setValues({ ...values, [f]: e.target.value })} />
              </div>
            ))}
            {error && <p className="field-error" role="alert">{error}</p>}
            <button className="button button-primary">{title}</button>
            <p>{isSignup ? <Link to="/signin">I already have an account</Link> : <Link to="/signup">Create an account</Link>}</p>
          </form>
        </div>
      </section>
    </>
  );
}
