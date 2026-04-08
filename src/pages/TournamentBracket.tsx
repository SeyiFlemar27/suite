import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiAward } from 'react-icons/fi';

export default function TournamentBracket() {
  const { id } = useParams();
  const navigate = useNavigate();
  console.log('Tournament ID:', id); // For future use

  const rounds = [
    {
      name: 'Quarter Finals',
      matches: [
        { player1: 'Player A', player2: 'Player B', score1: 95, score2: 87, winner: 1 },
        { player1: 'Player C', player2: 'Player D', score1: 92, score2: 94, winner: 2 },
        { player1: 'Player E', player2: 'Player F', score1: 88, score2: 85, winner: 1 },
        { player1: 'Player G', player2: 'Player H', score1: 91, score2: 89, winner: 1 },
      ]
    },
    {
      name: 'Semi Finals',
      matches: [
        { player1: 'Player A', player2: 'Player D', score1: 96, score2: 92, winner: 1 },
        { player1: 'Player E', player2: 'Player G', score1: 90, score2: 93, winner: 2 },
      ]
    },
    {
      name: 'Finals',
      matches: [
        { player1: 'Player A', player2: 'Player G', score1: 98, score2: 95, winner: 1 },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition"
        >
          <FiArrowLeft />
          Back to Tournaments
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
            <FiAward className="text-yellow-400" />
            Tournament Bracket
          </h1>
          <p className="text-gray-400">Photography Masters Championship - Round 3</p>
        </motion.div>

        {/* Prize Pool */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-r from-yellow-400/10 to-orange-500/10 border border-yellow-400/30 rounded-xl p-6 mb-8"
        >
          <div className="text-center">
            <div className="text-sm text-gray-400 mb-1">Total Prize Pool</div>
            <div className="text-4xl font-bold text-yellow-400">$5,000</div>
            <div className="text-sm text-gray-400 mt-2">Winner takes $3,000</div>
          </div>
        </motion.div>

        {/* Bracket */}
        <div className="overflow-x-auto pb-8">
          <div className="flex gap-8 min-w-max">
            {rounds.map((round, roundIdx) => (
              <motion.div
                key={roundIdx}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + roundIdx * 0.1 }}
                className="flex-1 min-w-[300px]"
              >
                <h3 className="text-xl font-semibold mb-4 text-center">{round.name}</h3>
                <div className="space-y-8">
                  {round.matches.map((match, matchIdx) => (
                    <div
                      key={matchIdx}
                      className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl overflow-hidden"
                    >
                      {/* Player 1 */}
                      <div className={`p-4 flex items-center justify-between border-b border-white/5 ${
                        match.winner === 1 ? 'bg-yellow-400/10 border-l-4 border-l-yellow-400' : ''
                      }`}>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500" />
                          <span className="font-semibold">{match.player1}</span>
                        </div>
                        <span className={`text-xl font-bold ${match.winner === 1 ? 'text-yellow-400' : 'text-gray-400'}`}>
                          {match.score1}
                        </span>
                      </div>

                      {/* Player 2 */}
                      <div className={`p-4 flex items-center justify-between ${
                        match.winner === 2 ? 'bg-yellow-400/10 border-l-4 border-l-yellow-400' : ''
                      }`}>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500" />
                          <span className="font-semibold">{match.player2}</span>
                        </div>
                        <span className={`text-xl font-bold ${match.winner === 2 ? 'text-yellow-400' : 'text-gray-400'}`}>
                          {match.score2}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Champion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-center"
        >
          <div className="inline-block bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl p-8">
            <FiAward className="text-6xl mx-auto mb-4 text-black" />
            <div className="text-black text-2xl font-bold mb-2">Champion</div>
            <div className="text-black text-3xl font-bold">Player A</div>
            <div className="text-black/80 mt-2">Final Score: 98</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
