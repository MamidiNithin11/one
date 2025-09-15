import { Link } from "react-router-dom";
import UserContext from "../context/UserContext";
import UserCard from "../components/UserCard";

export default function DashboardPage() {
  return (
    <UserContext.Consumer>
      {(value) => {
        const { users, loading } = value;

        if (loading) {
            return (
      <div className="flex flex-col justify-center items-center h-screen space-y-4">
        <div className="w-16 h-16 rounded-full border-4 border-t-indigo-500 animate-spin"></div>
        <p className="text-gray-600 text-lg font-medium">Loading user details...</p>
      </div>
    );
        }

        return (
            <div className="min-h-screen bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100 p-6">
  <div className="max-w-7xl mx-auto">
    <h1 className="text-4xl font-extrabold mb-8 text-gray-800 text-center sm:text-left">
      Dashboard
    </h1>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {users.map((user) => (
        <Link key={user.id} to={`/user/${user.id}`}>
          <div className="transform transition-transform hover:scale-105">
            <UserCard user={user} />
          </div>
        </Link>
      ))}
    </div>
  </div>
</div>

        );
      }}
    </UserContext.Consumer>
  );
}
