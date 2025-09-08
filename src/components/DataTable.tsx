import React from "react";

interface User {
  name: string;
  email: string;
  phone: string;
}

interface DataTableProps {
  users: User[];
}

const DataTable: React.FC<DataTableProps> = ({ users }) => {
  if (!Array.isArray(users) || users.length === 0) {
    return <p className="text-gray-500 text-center mt-4">No data available.</p>;
  }

  return (
    <div className="overflow-x-auto shadow rounded mt-4">
      <table className="min-w-full bg-gray-700  border-gray-200">
        <thead className="bg-gray-500">
          <tr>
            {Object.keys(users[0]).map((key) => (
              <th
                key={key}
                className="px-4 py-2 text-left text-sm font-medium text-white border-a"
              >
                {key}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {users.map((user, index) => (
            <tr key={index}>
              {Object.values(user).map((value, i) => (
                <td
                  key={i}
                  className="px-4 py-2 text-sm text-white border-a"
                >
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;
