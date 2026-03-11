import { useEffect, useState } from "react";
import axios from "axios";

const Leaderboard= () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchLeaderboard = async () => {
        try {
            const res = await axios.post(
                "/api/Prod/api/Scores/get-active-event-leaderboard",
                {}
            );

            setUsers(res.data);
            console.log(res.data);
        } catch (error) {
            console.error("Error fetching leaderboard:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLeaderboard();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center p-10">
                <div className="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full"></div>
            </div>
        );
    }

    return (
        <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">User Leaderboard</h2>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-100 text-gray-600 uppercase text-sm">
                            <th className="p-3">Rank</th>
                            <th className="p-3">User</th>
                            <th className="p-3">Score</th>
                            <th className="p-3">Games</th>
                        </tr>
                    </thead>

                    <tbody>
                        {users.map((user, index) => (
                            <tr key={user.id} className="border-b hover:bg-gray-50">
                                <td className="p-3 font-semibold">#{index + 1}</td>
                                <td className="p-3">{user.name}</td>
                                <td className="p-3 font-bold text-blue-600">{user.score}</td>
                                <td className="p-3">{user.gamesPlayed}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Leaderboard;