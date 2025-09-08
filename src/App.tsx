import { useState, useEffect } from "react";
import DataTable from "./components/DataTable";
import { addUsers, truncateUsers, listUsers } from "./services/api";
import Spinner from "./components/Spinner";

// Define the interface for users
interface User {
  name: string;
  email: string;
  phone: string;
}

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);

  // Load users on component mount
  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const data = await listUsers();
        setUsers(data);
      } catch (error) {
        console.error("Error listing users:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const handleExecute = async () => {
    setLoading(true);
    try {
      // Execute addUsers (internTest)
      await addUsers();

      // Reload the updated list from the backend
      const updatedUsers = await listUsers();
      setUsers(updatedUsers);
    } catch (error) {
      console.error("Error adding users:", error);
      alert("API execution failed");
    } finally {
      setLoading(false);
    }
  };

  const handleClear = async () => {
    setLoading(true);
    try {
      await truncateUsers();
      setUsers([]);
    } catch (error) {
      console.error("Error clearing users:", error);
      alert("Failed to truncate the table");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen dark:bg-gray-800 p-6 flex flex-col items-center">
      <header className="fixed top-0 left-0 w-full dark:bg-gray-700 shadow-md p-4 flex items-center justify-around z-50">
        <h1 className="text-2xl font-bold text-white">
          Fullstack Test H&W
        </h1>

        <div className="flex gap-4">
          <button
            onClick={handleExecute}
            disabled={loading}
            className="px-4 py-2 bg-violet-700 text-white rounded shadow hover:bg-violet-800 disabled:opacity-50"
          >
            {loading ? <Spinner /> : "Execute"}
          </button>

          <button
            onClick={handleClear}
            disabled={loading}
            className="px-4 py-2 bg-red-700 text-white rounded shadow hover:bg-red-800 disabled:opacity-50"
          >
            {loading ? <Spinner /> : "Clear"}
          </button>
        </div>
      </header>

      <div className="w-full max-w-4xl mt-24">
        <DataTable users={users} />
      </div>
    </div>
  );
}

export default App;
