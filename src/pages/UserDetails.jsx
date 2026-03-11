import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const UserDetails = () => {
  const { email } = useParams();
  const [winnings, setWinnings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const res = await axios.post(
        "https://x7c449yr36.execute-api.ap-south-1.amazonaws.com/Prod/api/RewardTier/get-user-winnings",
        {
          socialId: email,
        }
      );

      setWinnings(res.data.data || []);
    } catch (error) {
      console.error("Error fetching winnings:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[300px]">
        <div className="animate-spin h-10 w-10 border-4 border-blue-500 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-6">
        <h2 className="text-2xl font-bold text-gray-800">
          User Winnings
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          User Email
        </p>

        <span className="inline-block mt-1 font-mono text-blue-600 bg-blue-50 px-3 py-1 rounded-md text-sm">
          {email}
        </span>
      </div>

      {/* TABLE */}
      <div className="bg-white border border-gray-100 rounded-xl shadow-sm">

        <div className="overflow-x-auto">

          <table className="min-w-[700px] w-full text-sm">

            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 text-left">#</th>
                <th className="px-6 py-4 text-left">Date</th>
                <th className="px-6 py-4 text-left">Rank</th>
                <th className="px-6 py-4 text-left">Points</th>
                <th className="px-6 py-4 text-left">Claimed At</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">

              {winnings.length === 0 && (
                <tr>
                  <td
                    colSpan="5"
                    className="text-center py-10 text-gray-400"
                  >
                    No winnings found
                  </td>
                </tr>
              )}

              {winnings.map((item, index) => (
                <tr
                  key={index}
                  className="hover:bg-gray-50 transition"
                >

                  <td className="px-6 py-4 font-medium text-gray-700">
                    #{index + 1}
                  </td>

                  <td className="px-6 py-4 text-gray-600">
                    {new Date(item.createdAt).toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>

                  <td className="px-6 py-4">
                    <span className="bg-purple-50 text-purple-600 px-3 py-1 rounded-md text-xs font-semibold">
                      Rank #{item.rank}
                    </span>
                  </td>

                  <td className="px-6 py-4 font-semibold text-blue-600">
                    {item.points}
                  </td>

                  <td className="px-6 py-4 text-gray-500">
                    {item.claimedAt
                      ? new Date(item.claimedAt).toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })
                      : "-"}
                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default UserDetails;