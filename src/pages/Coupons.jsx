import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Coupons = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const [sortField, setSortField] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState("desc");

  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  const navigate = useNavigate();

  const fetchCoupons = async () => {
    try {
      const res = await axios.post(
        "https://x7c449yr36.execute-api.ap-south-1.amazonaws.com/Prod/get-all-coupons",
        {}
      );
      setUsers(res.data.data);
    } catch (error) {
      console.error("Error fetching coupons:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  const handleAction = (email) => {
    navigate(`/user/${encodeURIComponent(email)}`);
  };

  /* FILTER */

  const filteredUsers = users.filter((coupon) => {
    const created = new Date(coupon.createdAt);

    if (fromDate && created < new Date(fromDate)) return false;
    if (toDate && created > new Date(toDate)) return false;

    return true;
  });

  /* SORT */

  const sortedUsers = [...filteredUsers].sort((a, b) => {
    if (sortField === "createdAt") {
      return sortOrder === "asc"
        ? new Date(a.createdAt) - new Date(b.createdAt)
        : new Date(b.createdAt) - new Date(a.createdAt);
    }

    if (sortField === "couponValue") {
      return sortOrder === "asc"
        ? a.couponValue - b.couponValue
        : b.couponValue - a.couponValue;
    }

    return 0;
  });

  const toggleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("desc");
    }
  };

  /* PAGINATION */

  const indexOfLast = currentPage * rowsPerPage;
  const indexOfFirst = indexOfLast - rowsPerPage;

  const currentUsers = sortedUsers.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(sortedUsers.length / rowsPerPage);

  /* STATS */

  const totalCoupons = filteredUsers.length;

  const totalValue = filteredUsers.reduce(
    (sum, c) => sum + c.couponValue,
    0
  );

  const totalPoints = filteredUsers.reduce(
    (sum, c) => sum + c.pointsUsed,
    0
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[300px]">
        <div className="animate-spin h-10 w-10 border-4 border-blue-500 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 bg-gray-50 min-h-screen p-6 ">

      {/* HEADER */}
      <h1 className="text-2xl font-bold text-gray-800">
        Coupons Dashboard
      </h1>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <div className="bg-white border border-gray-100 shadow-sm rounded-xl p-6">
          <p className="text-xs text-gray-500 uppercase tracking-wide">
            Total Coupons
          </p>
          <h2 className="text-3xl font-bold text-gray-800 mt-1">
            {totalCoupons}
          </h2>
        </div>

        <div className="bg-white border border-gray-100 shadow-sm rounded-xl p-6">
          <p className="text-xs text-gray-500 uppercase tracking-wide">
            Total Coupon Value
          </p>
          <h2 className="text-3xl font-bold text-green-600 mt-1">
            ₹{totalValue}
          </h2>
        </div>

        <div className="bg-white border border-gray-100 shadow-sm rounded-xl p-6">
          <p className="text-xs text-gray-500 uppercase tracking-wide">
            Total Points Used
          </p>
          <h2 className="text-3xl font-bold text-blue-600 mt-1">
            {totalPoints}
          </h2>
        </div>

      </div>

      {/* FILTER */}

      <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-6 flex flex-wrap gap-6 items-end">

        <div className="flex flex-col">
          <label className="text-xs text-gray-500 mb-1">
            From Date
          </label>
          <input
            type="date"
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-200"
            value={fromDate}
            onChange={(e) => {
              setFromDate(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        <div className="flex flex-col">
          <label className="text-xs text-gray-500 mb-1">
            To Date
          </label>
          <input
            type="date"
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-200"
            value={toDate}
            onChange={(e) => {
              setToDate(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        <button
          className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition"
          onClick={() => {
            setFromDate("");
            setToDate("");
          }}
        >
          Reset Filters
        </button>

      </div>

      {/* TABLE */}

      <div className="bg-white border border-gray-100 rounded-xl shadow-sm">

        <div className="overflow-x-auto">

          <table className="min-w-[900px] w-full text-sm">

            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500 border-b border-gray-100">

              <tr>
                <th className="px-6 py-4 text-left">#</th>
                <th className="px-6 py-4 text-left">User</th>
                <th className="px-6 py-4 text-left">Coupon Code</th>

                <th
                  className="px-6 py-4 text-left cursor-pointer"
                  onClick={() => toggleSort("couponValue")}
                >
                  Value ⇅
                </th>

                <th className="px-6 py-4 text-left">Points</th>

                <th
                  className="px-6 py-4 text-left cursor-pointer"
                  onClick={() => toggleSort("createdAt")}
                >
                  Created ⇅
                </th>

                <th className="px-6 py-4 text-center">Action</th>
              </tr>

            </thead>

            <tbody className="divide-y divide-gray-100">

              {currentUsers.map((coupon, index) => (

                <tr
                  key={index}
                  className="hover:bg-gray-50 transition"
                >

                  <td className="px-6 py-4 font-medium text-gray-700">
                    #{indexOfFirst + index + 1}
                  </td>

                  <td className="px-6 py-4 text-gray-700">
                    {coupon.user}
                  </td>

                  <td className="px-6 py-4">
                    <span className="font-mono text-blue-600 bg-blue-50 px-3 py-1 rounded-md text-xs">
                      {coupon.couponCode}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-green-600 font-semibold">
                    ₹{coupon.couponValue}
                  </td>

                  <td className="px-6 py-4 text-gray-600">
                    {coupon.pointsUsed}
                  </td>

                  <td className="px-6 py-4 text-gray-500">
                    {new Date(coupon.createdAt).toLocaleDateString(
                      "en-GB",
                      {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      }
                    )}
                  </td>

                  <td className="px-6 py-4 text-center">

                    <button
                      className="bg-green-500 hover:bg-green-600 text-white text-xs font-medium px-4 py-1.5 rounded-md shadow-sm transition"
                      onClick={() => handleAction(coupon.user)}
                    >
                      View
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

      {/* PAGINATION */}

      <div className="flex justify-between items-center bg-white border border-gray-100 rounded-xl shadow-sm px-6 py-4">

        <button
          className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg disabled:opacity-40"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Previous
        </button>

        <span className="text-sm text-gray-600">
          Page {currentPage} of {totalPages || 1}
        </span>

        <button
          className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg disabled:opacity-40"
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Next
        </button>

      </div>

    </div>
  );
};

export default Coupons;