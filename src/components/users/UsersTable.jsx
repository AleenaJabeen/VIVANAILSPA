import React, { useState, useMemo } from "react";
import {searchIcon,previousIcon} from '../../assets'

export default function UsersTable() {
  // Dummy users array
  const users = [
    { id: "0001", name: "Safa Jafarova", birthDate: "11.05.2002", startDate: "27.11.2023", phone: "+994 51 123 4567" },
    { id: "0002", name: "Safa Jafarova", birthDate: "11.05.2002", startDate: "20.11.2023", phone: "+994 51 123 4567" },
    { id: "0003", name: "Safa Jafarova", birthDate: "11.05.2002", startDate: "29.11.2023", phone: "+994 51 123 4567" },
    { id: "0004", name: "Safa Jafarova", birthDate: "11.05.2002", startDate: "15.11.2023", phone: "+994 51 123 4567" },
    { id: "0005", name: "Safa Jafarova", birthDate: "11.05.2002", startDate: "30.11.2023", phone: "+994 51 123 4567" },
    { id: "0006", name: "Safa Jafarova", birthDate: "11.05.2002", startDate: "18.11.2023", phone: "+994 51 123 4567" },
    { id: "0007", name: "Safa Jafarova", birthDate: "11.05.2002", startDate: "25.11.2023", phone: "+994 51 123 4567" },
    { id: "0008", name: "Safa Jafarova", birthDate: "11.05.2002", startDate: "10.11.2023", phone: "+994 51 123 4567" },
    { id: "0009", name: "Safa Jafarova", birthDate: "11.05.2002", startDate: "05.11.2023", phone: "+994 51 123 4567" },
  ];

  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 7;

  // Convert "dd.mm.yyyy" string → Date
  const parseDate = (dateStr) => {
    const [day, month, year] = dateStr.split(".");
    return new Date(`${year}-${month}-${day}`);
  };

  // Filtering + sorting
  const filteredUsers = useMemo(() => {
    let filtered = users.filter(
      (u) =>
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.id.includes(search)
    );

    filtered.sort((a, b) => {
      switch (sortOrder) {
        case "newest":
          return parseDate(b.startDate) - parseDate(a.startDate);
        case "oldest":
          return parseDate(a.startDate) - parseDate(b.startDate);
        case "az":
          return a.name.localeCompare(b.name);
        case "za":
          return b.name.localeCompare(a.name);
        case "id-asc":
          return parseInt(a.id) - parseInt(b.id);
        case "id-desc":
          return parseInt(b.id) - parseInt(a.id);
        default:
          return 0;
      }
    });

    return filtered;
  }, [users, search, sortOrder]);

  // Pagination
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedUsers = filteredUsers.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <div className="px-8 py-6">
      <h2 className="text-2xl font-[Poppins] text-[#000000] font-semibold mb-3">Users</h2>

      {/* Search & Sort */}
      <div className=" border border-[#00000026] rounded-lg py-2 px-4 pb-[5rem]">
      <div className="flex flex justify-between mb-4 space-y-2">
       <div className="w-[255px] flex items-center gap-2 border-b border-[#E7E7E7] p-2">
        <img src={searchIcon} alt="Search" />
        <input
          type="text"
          placeholder="Search"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          className="w-full text-[#B5B7C0] font-[Inter] px-3 py-2 text-sm focus:outline-none"
        />
        </div>

        {/* Sort Dropdown */}
        <div className="font-[Poppins] flex items-center space-x-2 text-sm">
          <span className="text-[#7E7E7E] text-nowrap">Sort by :</span>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="font-medium text-[#000000] px-2 py-1 text-sm focus:outline-none appearance-none"
          >
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
            <option value="az">Name A–Z</option>
            <option value="za">Name Z–A</option>
            <option value="id-asc">ID Asc</option>
            <option value="id-desc">ID Desc</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-scroll no-scrollbar">
        <table className="w-full text-sm text-left border-collapse">
          <thead className="border-b text-nowrap border-[#EEEEEE] font-[Inter] font-medium text-[#B5B7C0]">
            <tr>
              <th className="py-5 px-4"># ID</th>
              <th className="py-5 px-4">Customer Name</th>
              <th className="py-5 px-4">Birth date</th>
              <th className="py-5 px-4">Start date</th>
              <th className="py-5 px-4">Telefon</th>
            </tr>
          </thead>
          <tbody>
            {paginatedUsers.map((user) => (
              <tr key={user.id} className="font-[Inter] text-nowrap border-b border-[#EEEEEE] hover:bg-gray-50 text-[#6C6F77] font-medium">
                <td className="py-6 px-4"># {user.id}</td>
                <td className="py-6 px-4">{user.name}</td>
                <td className="py-6 px-4">{user.birthDate}</td>
                <td className="py-6 px-4">{user.startDate}</td>
                <td className="py-6 px-4">{user.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-end items-center mt-4 gap-2">
        <button
          onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
          disabled={currentPage === 1}
          className="text-sm text-[#6C6F77] w-[26px] h-[24px]"
        >
        <img src={previousIcon} alt="Previous Page" />
        </button>
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={`flex items-center justify-center gap-2 w-[26px] h-[24px] rounded-sm ${
              currentPage === i + 1 ? "bg-[#6C6F77] text-white" : "text-[#6C6F77]"
            }`}
          >
            {i + 1}
          </button>
        ))}
        <button
          onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
          disabled={currentPage === totalPages}
          className="text-sm text-[#6C6F77] w-[26px] h-[24px] px-2"
        >
           <img src={previousIcon} alt="Previous Page" className="rotate-[180deg]" />
        </button>
      </div>
      </div>
    </div>
  );
}
