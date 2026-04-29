const Sidebar = () => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 space-y-4 text-center">
      <button className="w-full py-2 rounded-lg bg-green-100 text-green-700 font-semibold">
        Overview
      </button>

      <button className="w-full py-2 rounded-lg hover:bg-green-50">
        Appointments
      </button>

      <button className="w-full py-2 rounded-lg hover:bg-green-50">
        Profile
      </button>

      <hr />

      <button className="w-full py-2 rounded-lg bg-gray-900 text-white">
        Logout
      </button>

      <button className="w-full py-2 rounded-lg bg-red-500 text-white">
        Delete Account
      </button>
    </div>
  );
};

export default Sidebar;
