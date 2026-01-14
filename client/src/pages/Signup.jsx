import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Signup = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({});

  const submit = async (e) => {
    e.preventDefault();
    await register(form.name, form.email, form.password);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2">
      {/* Left Section */}
      <div className="hidden md:flex flex-col justify-center px-16 bg-blue-600 text-white">
        <h1 className="text-4xl font-bold">Create Account</h1>
        <p className="text-lg text-blue-100 mt-3">Join us today</p>
      </div>

      {/* Right Section */}
      <div className="flex items-center justify-center bg-gray-50 px-6">
        <form
          onSubmit={submit}
          className="bg-white p-8 rounded-lg shadow-md w-full max-w-md space-y-4"
        >
          <input
            placeholder="Name"
            className="w-full border px-4 py-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            placeholder="Email"
            className="w-full border px-4 py-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            placeholder="Password"
            type="password"
            className="w-full border px-4 py-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <button className="w-full bg-blue-600 text-white py-3 rounded font-semibold hover:bg-blue-700 transition">
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
 