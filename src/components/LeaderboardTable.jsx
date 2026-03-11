const users = [
  { rank: 1, name: "Amit Sharma", score: 980, games: 25 },
  { rank: 2, name: "Rahul Verma", score: 920, games: 22 },
  { rank: 3, name: "Priya Singh", score: 890, games: 20 },
  { rank: 4, name: "Karan Patel", score: 850, games: 19 },
  { rank: 5, name: "Neha Gupta", score: 810, games: 18 },
];

const LeaderboardTable = () => {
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
              <th className="p-3">Games Played</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr
                key={user.rank}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="p-3 font-semibold">#{user.rank}</td>
                <td className="p-3">{user.name}</td>
                <td className="p-3 font-bold text-blue-600">{user.score}</td>
                <td className="p-3">{user.games}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LeaderboardTable;