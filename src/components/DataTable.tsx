import React, { useState } from "react";

interface User {
  name: string;
  email: string;
  phone: string | number;
}

interface DataTableProps {
  users: User[];
}

const DataTable: React.FC<DataTableProps> = ({ users = [] }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  if (!users || users.length === 0) {
    return <p className="text-gray-500 text-center mt-4">No data available.</p>;
  }

  // Função para formatar telefone
  const formatPhone = (phone: string | number) => {
    const cleaned = ("" + phone).replace(/\D/g, ""); // remove tudo que não é número
    if (cleaned.length === 10) {
      const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
      if (match) {
        return `(${match[1]}) ${match[2]} ${match[3]}`;
      }
    }
    return phone.toString();
  };

  // Paginação
  const totalPages = Math.ceil(users.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedUsers = users.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="overflow-x-auto shadow rounded mt-4">
      <table className="min-w-full bg-gray-700 border-gray-200">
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
          {paginatedUsers.map((user, index) => (
            <tr key={index}>
              {Object.entries(user).map(([key, value], i) => (
                <td
                  key={i}
                  className="px-4 py-2 text-sm text-white border-a"
                >
                  {key === "phone" ? formatPhone(value) : value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Paginação */}
      <div className="flex justify-center mt-4 gap-2">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((p) => p - 1)}
          className="px-3 py-1 bg-gray-500 text-white rounded disabled:opacity-50"
        >
          Prev
        </button>
        <span className="px-3 py-1 bg-gray-600 text-white rounded">
          Page {currentPage} / {totalPages}
        </span>
        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((p) => p + 1)}
          className="px-3 py-1 bg-gray-500 text-white rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default DataTable;
