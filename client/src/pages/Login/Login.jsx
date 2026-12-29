import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";
import FormField from "../../components/Forms/FormField";
import { useAuth } from "../../context/AuthContext";

const roleHome = { donor: "/donor", hospital: "/hospital", admin: "/admin" };

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await login(form.email, form.password);
      navigate(roleHome[data.role] || "/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="max-w-md mx-auto px-6 py-20">
        <p className="eyebrow text-crimson mb-3">Welcome back</p>
        <h1 className="font-display text-3xl font-semibold mb-8">Log in to LifeLink</h1>

        {error && (
          <p className="mb-4 text-sm bg-crimson-tint text-crimson-deep px-4 py-3 rounded-xl shadow-[0_2px_8px_-2px_rgba(180,23,45,0.25)]">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <FormField
            label="Email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
          />
          <FormField
            label="Password"
            type="password"
            required
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="********"
          />
          <button type="submit" disabled={loading} className="btn-primary py-3 mt-2">
            {loading ? "Logging in..." : "Log in"}
          </button>
        </form>

        <p className="text-sm text-ink/60 mt-6">
          New to LifeLink?{" "}
          <Link to="/register" className="text-crimson font-medium">
            Create an account
          </Link>
        </p>
      </div>
    </MainLayout>
  );
};

export default Login;
