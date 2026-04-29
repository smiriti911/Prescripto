import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from "../services/axios";
import { uploadToCloudinary } from "../utils/uploadToCloudinary";
import Loader from "../components/Loader";

export default function Signup() {
  const navigate = useNavigate();

  const [imageUploading, setImageUploading] = useState(false);


  // 1️⃣ form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "patient",
    gender: "",
    photo: "",
  });

  // 2️⃣ ui state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 3️⃣ input handler
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 4️⃣ image upload handler
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      setImageUploading(true);
      const imageUrl = await uploadToCloudinary(file);
      setFormData({ ...formData, photo: imageUrl });
    } catch {
      setError("Image upload failed");
    } finally {
      setImageUploading(false);
    }
  };

  // 5️⃣ submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);
      await axiosInstance.post("/auth/register", formData);
      navigate("/login");
    } catch (err) {
      if (err.response?.status === 409) {
    setError("An account with this email already exists");
  } else if (err.response?.status === 400) {
    setError(err.response?.data?.message || "Invalid input");
  } else {
    setError("Something went wrong. Please try again.");
  }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <Loader
    show={imageUploading || loading}
    text={imageUploading ? "Uploading image..." : "Creating account..."}
  />
    <section className=" bg-lime-50  flex items-center">
      <div className="max-w-6xl mx-auto w-full px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Illustration / Visual */}
          <div className="lg:col-span-6 hidden lg:flex justify-center">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/signup-illustration.png"
                alt="Create account"
                className="w-full max-w-md object-cover"
              />
              <div className="absolute inset-0 bg-green-800/10" />
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-6">
            <div className="bg-lime-50 rounded-3xl p-4 md:p-10">

              <h2 className="text-3xl font-bold text-green-900 mb-2">
                Create an account
              </h2>
              <p className="text-green-700 mb-5">
                Find trusted doctors and book appointments with ease.
              </p>

              {error && (
                <p className="text-red-600 text-sm mb-4">{error}</p>
              )}

              <form className="space-y-2" onSubmit={handleSubmit}>

                {/* Full Name */}
                <div>
                  <label className="text-sm font-medium text-green-800">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    onChange={handleChange}
                    required
                    className="mt-1 w-full rounded-lg border border-green-200
                    px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="text-sm font-medium text-green-800">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    onChange={handleChange}
                    required
                    className="mt-1 w-full rounded-lg border border-green-200
                    px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
                  />
                </div>

                {/* Password */}
                <div>
                  <label className="text-sm font-medium text-green-800">
                    Password
                  </label>
                  <input
                    type="password"
                    name="password"
                    placeholder="Create a password"
                    onChange={handleChange}
                    required
                    className="mt-1 w-full rounded-lg border border-green-200
                    px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
                  />
                </div>

                {/* Role & Gender */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-green-800">
                      Are you a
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

                  <div>
                    <label className="text-sm font-medium text-green-800">
                      Gender
                    </label>
                    <select
                      name="gender"
                      onChange={handleChange}
                      className="mt-1 w-full rounded-lg border border-green-200
                      px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
                    >
                     <option value="">Select</option>
  <option value="male">Male</option>
  <option value="female">Female</option>
  <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                {/* Upload Photo */}
                {/* Upload Photo */}
<div className="flex items-center gap-4">

  {/* Image / Loader */}
 <div className="w-14 h-14 rounded-full bg-lime-100 flex items-center justify-center overflow-hidden">
  {formData.photo ? (
    <img
      src={formData.photo}
      alt="profile preview"
      className="w-full h-full object-cover"
    />
  ) : (
    <span className="text-green-700 font-semibold">IMG</span>
  )}
</div>


  <label className="text-sm font-medium text-green-800 hover:underline cursor-pointer">
    {formData.photo ? "Change Photo" : "Upload Photo"}
    <input
      type="file"
      accept="image/*"
      hidden
      onChange={handleImageUpload}
    />
  </label>
</div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading || imageUploading}
                  className="w-full mt-4 bg-green-800 text-white
                  py-3 rounded-xl font-semibold
                  transition-all duration-300
                  hover:bg-green-700 hover:shadow-xl hover:-translate-y-0.5"
                >
                  {loading ? "Uploading..." : "Sign Up"}
                </button>

              </form>

              {/* Login Link */}
              <p className="text-sm text-center text-green-700 mt-6">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-green-900 hover:underline"
                >
                  Login
                </Link>
              </p>

            </div>
          </div>

        </div>
      </div>
    </section>
    </>
  );
}
