import { useAuth } from "../../context/AuthContext";

const DoctorProfile = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold text-green-800 mb-4">
        Doctor Profile
      </h1>

      <img
        src={user.photo}
        alt="doctor"
        className="w-28 h-28 rounded-full object-cover mb-4"
      />

      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Role:</strong> {user.role}</p>
    </div>
  );
};

export default DoctorProfile;
