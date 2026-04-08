import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Leaderboards() {
  const [timeframe, setTimeframe] = useState('all-time');

  const leaderboard = [
    { rank: 1, name: 'Alex Thompson', points: 15420, badges: 47, wins: 23, avatar: '🏆' },
    { rank: 2, name: 'Sarah Johnson', points: 14850, badges: 42, wins: 19, avatar: '🥈' },
    { rank: 3, name: 'Mike Chen', points: 13920, badges: 39, wins: 18, avatar: '🥉' },
    { rank: 4, name: 'Emma Davis', points: 12340, badges: 35, wins: 15, avatar: '👤' },
    { rank: 5, name: 'John Smith', points: 11890, badges: 33, wins: 14, avatar: '👤' },
    { rank: 6, name: 'Lisa Wang', points: 10560, badges: 29, wins: 12, avatar: '👤' },
    { rank: 7, name: 'David Park', points: 9870, badges: 27, wins: 11, avatar: '👤' },
    { rank: 8, name: 'Rachel Green', points: 8945, badges: 24, wins: 9, avatar: '👤' },
    { rank: 9, name: 'Tom Wilson', points: 8120, badges: 22, wins: 8, avatar: '👤' },
    { rank: 10, name: 'Anna Martinez', points: 7650, badges: 20, wins: 7, avatar: '👤' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-semibold text-yellow-400">Leaderboards</h1>
          <p className="text-gray-400 mt-2">Top performers in the community</p>
        </div>

        <div className="flex gap-2">
          {['all-time', 'monthly', 'weekly'].map((period) => (
            <button
              key={period}
              onClick={() => setTimeframe(period)}
              className={`px-4 py-2 rounded-lg text-sm transition capitalize ${
                timeframe === period
                  ? 'bg-yellow-400 text-black font-semibold'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10'
              }`}
            >
              {period.replace('-', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Top 3 Podium */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {leaderboard.slice(0, 3).map((user, index) => (
          <motion.div
            key={user.rank}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`rounded-xl p-6 text-center ${
              user.rank === 1
                ? 'bg-gradient-to-b from-yellow-400/20 to-transparent border-2 border-yellow-400'
                : user.rank === 2
                ? 'bg-gradient-to-b from-gray-400/20 to-transparent border-2 border-gray-400'
                : 'bg-gradient-to-b from-orange-400/20 to-transparent border-2 border-orange-400'
            }`}
          >
            <div className="text-6xl mb-3">{user.avatar}</div>
            <h3 className="text-xl font-semibold mb-2">{user.name}</h3>
            <div className="text-3xl font-bold text-yellow-400 mb-4">
              {user.points.toLocaleString()}
            </div>
            <div className="flex justify-around text-sm">
              <div>
                <div className="text-gray-400">Badges</div>
                <div className="font-semibold">{user.badges}</div>
              </div>
              <div>
                <div className="text-gray-400">Wins</div>
                <div className="font-semibold">{user.wins}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Full Leaderboard Table */}
      <div className="bg-[#111] border border-white/10 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-white/5 border-b border-white/10">
            <tr>
              <th className="text-left p-4 text-gray-400 font-semibold">Rank</th>
              <th className="text-left p-4 text-gray-400 font-semibold">User</th>
              <th className="text-left p-4 text-gray-400 font-semibold">Points</th>
              <th className="text-left p-4 text-gray-400 font-semibold">Badges</th>
              <th className="text-left p-4 text-gray-400 font-semibold">Wins</th>
              <th className="text-left p-4 text-gray-400 font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {leaderboard.map((user, index) => (
              <motion.tr
                key={user.rank}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="border-b border-white/5 hover:bg-white/5 transition"
              >
                <td className="p-4">
                  <span className={`font-bold text-lg ${
                    user.rank === 1 ? 'text-yellow-400' :
                    user.rank === 2 ? 'text-gray-400' :
                    user.rank === 3 ? 'text-orange-400' :
                    'text-gray-500'
                  }`}>
                    #{user.rank}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
                      {user.avatar}
                    </div>
                    <span className="font-semibold">{user.name}</span>
                  </div>
                </td>
                <td className="p-4">
                  <span className="font-semibold text-yellow-400">
                    {user.points.toLocaleString()}
                  </span>
                </td>
                <td className="p-4">{user.badges}</td>
                <td className="p-4">{user.wins}</td>
                <td className="p-4">
                  <button className="text-purple-400 hover:text-purple-300 text-sm">
                    View Profile
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Your Rank */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-600/20 to-transparent border border-purple-400/30 rounded-xl p-6"
      >
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold mb-1">Your Rank</h3>
            <p className="text-gray-400 text-sm">Keep participating to climb the leaderboard!</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-yellow-400">#—</div>
            <div className="text-sm text-gray-400">0 points</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
