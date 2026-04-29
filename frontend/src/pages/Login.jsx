import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from "../services/axios";
import { useAuth } from "../context/AuthContext";
import { FaEyeSlash , FaEye} from "react-icons/fa";
export default function Login() {
  const navigate = useNavigate();


  const {login}=useAuth();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "patient",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // input handler
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const res = await axiosInstance.post("/auth/login", formData);

      // store token (for now)
      localStorage.setItem("token", res.data.token);
      login(res.data.user); // update context

      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Invalid email or password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-lime-50 flex items-center py-20">
      <div className="max-w-md mx-auto w-full bg-lime-50 p-8 rounded-3xl">

        <h2 className="text-3xl font-bold text-green-900 mb-2">
          Welcome back
        </h2>
        <p className="text-green-700 mb-6">
          Login to continue to Swasthya
        </p>

        {error && (
          <p className="text-red-600 text-sm mb-4">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Email */}
          <div>
            <label className="text-sm font-medium text-green-800">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              required
              onChange={handleChange}
              placeholder="Enter your email"
              className="mt-1 w-full rounded-lg border border-green-200
              px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          {/* Password with show/hide */}
          <div className="relative">
            <label className="text-sm font-medium text-green-800">
              Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              required
              onChange={handleChange}
              placeholder="Enter your password"
              className="mt-1 w-full rounded-lg border border-green-200
              px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-9 text-green-700"
            >
              {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
            </button>
          </div>

          {/* Role */}
          <div>
            <label className="text-sm font-medium text-green-800">
              Login as
            </label>
            <select
              name="role"
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border border-green-200
              px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            >
              <option value="patient">Patient</option>
              <option value="doctor">Doctor</option>
            </select>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-800 text-white py-3 rounded-xl
            font-semibold transition-all duration-300
            hover:bg-green-700 hover:shadow-xl"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-sm text-center text-green-700 mt-6">
          Don’t have an account?{" "}
          <Link
            to="/sign-up"
            className="font-semibold text-green-900 hover:underline"
          >
            Sign up
          </Link>
        </p>

      </div>
    </section>
  );
}
