import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white p-8 rounded shadow text-center">
        <h1 className="text-2xl font-bold mb-2">
          Welcome {user?.name}
        </h1>
        <button
          onClick={logout}
          className="mt-4 bg-blue-600 text-white px-6 py-3 rounded"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
