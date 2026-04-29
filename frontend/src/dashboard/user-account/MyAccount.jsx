import { useState} from "react";
import { useAuth } from "../../context/AuthContext";
import axiosInstance from "../../services/axios";
import { useNavigate } from "react-router-dom";
import { FiEdit2 } from "react-icons/fi";
import Bookings from "./Bookings";

const MyAccount = () => {
  const { user, setUser, logout } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("profile");

  const [formData, setFormData] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    gender: user?.gender || "",
    bloodType: user?.bloodType || "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [showDelete, setShowDelete] = useState(false);





  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await axiosInstance.put("/users/profile/me", formData);
      setUser(res.data.data);
      setMessage("Profile updated successfully");
    } catch {
      setMessage("Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    try {
      await axiosInstance.delete("/users/profile/me");
      logout();
      navigate("/signup");
    } catch {
      alert("Failed to delete account");
    }
  };

  return (
    <div className=" bg-lime-50 px-4 py-10">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8">

        {/* LEFT PANEL */}
      <div className="hidden md:flex md:col-span-4 bg-lime-50 rounded-xl p-6 flex-col items-center text-center">
        <img
          src={user.photo || "/avatar.png"}
          alt="User"
          className="w-28 h-28 rounded-full object-cover mt-30"
        />

        <h2 className="mt-4 text-xl font-semibold text-green-800">
          {user.name}
        </h2>

        <span className=" text-xs bg-rose-100 text-rose-700 px-3 py-1 rounded-full mt-2">
          {user.role}
        </span>
      </div>
        {/* RIGHT PANEL */}
        <div className="md:col-span-8 bg-lime-50 rounded-xl  p-6">

          {/* Tabs */}
          <div className=" flex flex-row gap-4 w-full mb-10">
            <button
              onClick={() => setActiveTab("profile")}
              className={`w-full px-4 py-3 rounded-lg font-medium ${
                activeTab === "profile"
                  ? "bg-green-700 text-lime-50"
                  : "bg-lime-50 text-green-800 hover:bg-lime-100"
              }`}
            >
              Profile Details
            </button>

            <button
              onClick={() => setActiveTab("appointments")}
              className={`w-full  px-4 py-3 rounded-lg font-medium ${
                activeTab === "appointments"
                  ? "bg-green-700 text-lime-50"
                  : "bg-lime-50 text-green-800 hover:bg-lime-100"
              }`}
            >
              My Appointments
            </button>
          </div>
          {/* PROFILE TAB */}
          {activeTab === "profile" && (
            <>
              <h3 className="text-xl font-semibold text-green-700 mb-6">
                Profile Information
              </h3>

              <form
                onSubmit={handleUpdate}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {/* Editable Fields */}
                {[
                  { label: "Name", name: "name", type: "text" },
                  { label: "Phone", name: "phone", type: "text" },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="text-sm text-gray-600 flex items-center gap-2">
                      {field.label}
                      <FiEdit2 className="text-green-600 text-xs" />
                    </label>
                    <input
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleChange}
                      className="mt-1 w-full rounded-lg border border-green-300  px-3 py-2"
                    />
                  </div>
                ))}

                <div>
                  <label className="text-sm text-green-600 flex items-center gap-2">
                    Gender <FiEdit2 className="text-green-600 text-xs" />
                  </label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className="mt-1 w-full rounded-lg border border-green-200 px-3 py-2 bg-lime-50"
                  >
                  
                  <option value="" >Select Gender</option>
                    <option value="male" >Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm text-gray-600 flex items-center gap-2">
                    Blood Type <FiEdit2 className="text-green-600 text-xs" />
                  </label>
                  <input
                    name="bloodType"
                    value={user.bloodType}
                    onChange={handleChange}
                    className="mt-1 w-full rounded-lg border border-green-200  px-3 py-2"
                  />
                </div>

                {/* Non-editable */}
                <div>
                  <label className="text-sm text-gray-600">Email</label>
                  <input
                    value={user.email}
                    disabled
                    className="mt-1 w-full rounded-lg bg-green-100 px-3 py-2"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-600">Role</label>
                  <input
                    value={user.role}
                    disabled
                    className="mt-1 w-full rounded-lg bg-green-100 px-3 py-2 capitalize"
                  />
                </div>

                <div className="md:col-span-2 flex justify-between items-center mt-4">
                  <button
                    disabled={loading}
                    className="bg-green-800 hover:bg-green-700 text-lime-50 px-4 p-2 rounded-lg"
                  >
                    {loading ? "Saving..." : "Update Profile"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowDelete(true)}
                    className="bg-rose-100 p-2 px-4 rounded-lg text-red-600 cursor-pointer hover:bg-rose-200"
                  >
                    Delete Account
                  </button>
                </div>
              </form>

              {message && (
                <p className="mt-4 text-sm text-green-600">{message}</p>
              )}
            </>
          )}

          {/* APPOINTMENTS TAB */}
          {activeTab === "appointments" && (
            <>
              <h3 className="text-xl font-semibold text-green-700 mb-4">
                My Appointments
              </h3>

              <div className=" border border-green-100 rounded-lg p-6 text-center text-gray-500">
                <Bookings/>
              </div>
            </>
          )}
        </div>
      </div>

      {/* DELETE MODAL */}
      {showDelete && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-sm">
            <h3 className="text-lg font-semibold text-red-600 mb-2">
              Delete Account?
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              This action is permanent and cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowDelete(false)}
                className="px-4 py-2 border rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteAccount}
                className="px-4 py-2 bg-red-600 text-white rounded-lg"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyAccount;
