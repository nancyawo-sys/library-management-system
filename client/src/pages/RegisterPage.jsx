import { useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

export default function RegisterPage() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Registration failed");
      const token = data.access_token ?? data.token;
      if (token) {
        localStorage.setItem("token", token);
        navigate("/");
      } else {
        navigate("/login");
      }
    } catch (err) {
      setError(Array.isArray(err.message) ? err.message.join(", ") : err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto flex max-w-sm flex-col gap-3 p-6">
      <h1 className="text-2xl font-bold">Register</h1>
      {error && <p role="alert" className="text-red-700">{error}</p>}
      <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required className="rounded border p-2" />
      <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} required className="rounded border p-2" />
      <input name="password" type="password" placeholder="Password" value={formData.password} onChange={handleChange} required className="rounded border p-2" />
      <button type="submit" className="rounded bg-emerald-700 p-2 text-white">Create account</button>
    </form>
  );
}