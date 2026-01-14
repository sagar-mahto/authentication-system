import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    await login(email, password);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2">
      <div className="hidden md:flex flex-col justify-center px-16 bg-blue-600 text-white">
        <h1 className="text-4xl font-bold">Welcome Back</h1>
        <p className="text-lg text-blue-100 mt-3">
          Login to your account
        </p>
      </div>

      <div className="flex items-center justify-center bg-gray-50 px-6">
        <form
          onSubmit={submit}
          className="bg-white p-8 rounded-lg shadow-md w-full max-w-md space-y-4"
        >
          <input
            placeholder="Email"
            className="w-full border px-4 py-3 rounded"
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            placeholder="Password"
            type="password"
            className="w-full border px-4 py-3 rounded"
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="w-full bg-blue-600 text-white py-3 rounded">
            Login
          </button>
          <p className="text-sm text-center">
            No account?{" "}
            <Link to="/signup" className="text-blue-600">
              Sign up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
