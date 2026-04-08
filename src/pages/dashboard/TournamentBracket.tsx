import { motion } from 'framer-motion';
import { FaTrophy, FaArrowLeft } from 'react-icons/fa';
import { useNavigate, useParams } from 'react-router-dom';

export default function TournamentBracket() {
  const navigate = useNavigate();
  const { id: _tournamentId } = useParams();

  const bracket = {
    title: "Summer Design Championship",
    round: "Semi-Finals",
    matches: [
      {
        round: "Quarter Finals",
        matches: [
          { player1: "Alex Chen", score1: "245", player2: "Sarah Johnson", score2: "198", winner: 1 },
          { player1: "Mike Davis", score1: "220", player2: "Emma Wilson", score2: "235", winner: 2 },
          { player1: "John Smith", score1: "189", player2: "Lisa Brown", score2: "210", winner: 2 },
          { player1: "Tom Anderson", score1: "255", player2: "Kate Miller", score2: "190", winner: 1 },
        ]
      },
      {
        round: "Semi Finals",
        matches: [
          { player1: "Alex Chen", score1: "280", player2: "Emma Wilson", score2: "265", winner: 1 },
          { player1: "Lisa Brown", score1: "240", player2: "Tom Anderson", score2: "275", winner: 2 },
        ]
      },
      {
        round: "Finals",
        matches: [
          { player1: "Alex Chen", score1: "---", player2: "Tom Anderson", score2: "---", winner: 0 },
        ]
      }
    ]
  };

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-400 hover:text-yellow-400 mb-4 transition"
          >
            <FaArrowLeft /> Back
          </button>
          <div className="flex items-center gap-4 mb-2">
            <FaTrophy className="text-yellow-400 text-3xl" />
            <h1 className="text-3xl font-bold">{bracket.title}</h1>
          </div>
          <p className="text-gray-400">Tournament Bracket - {bracket.round}</p>
        </div>

        {/* Bracket Display */}
        <div className="overflow-x-auto">
          <div className="flex gap-8 min-w-max pb-8">
            {bracket.matches.map((roundData, roundIndex) => (
              <div key={roundIndex} className="flex flex-col gap-4">
                <h2 className="text-xl font-semibold text-yellow-400 mb-4 text-center">
                  {roundData.round}
                </h2>
                
                {roundData.matches.map((match, matchIndex) => (
                  <motion.div
                    key={matchIndex}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: roundIndex * 0.2 + matchIndex * 0.1 }}
                    className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-lg p-4 w-64"
                  >
                    {/* Player 1 */}
                    <div className={`flex items-center justify-between p-3 rounded mb-2 ${
                      match.winner === 1 ? 'bg-yellow-400/10 border border-yellow-400/30' : 'bg-white/5'
                    }`}>
                      <span className={match.winner === 1 ? 'text-yellow-400 font-semibold' : ''}>
                        {match.player1}
                      </span>
                      <span className="font-mono text-lg">{match.score1}</span>
                    </div>

                    {/* Player 2 */}
                    <div className={`flex items-center justify-between p-3 rounded ${
                      match.winner === 2 ? 'bg-yellow-400/10 border border-yellow-400/30' : 'bg-white/5'
                    }`}>
                      <span className={match.winner === 2 ? 'text-yellow-400 font-semibold' : ''}>
                        {match.player2}
                      </span>
                      <span className="font-mono text-lg">{match.score2}</span>
                    </div>

                    {match.winner === 0 && (
                      <div className="text-center mt-2 text-sm text-gray-400">
                        Starting Soon
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Tournament Info */}
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-lg p-6">
            <h3 className="text-gray-400 text-sm mb-2">Prize Pool</h3>
            <p className="text-2xl font-bold text-yellow-400">$10,000</p>
          </div>
          <div className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-lg p-6">
            <h3 className="text-gray-400 text-sm mb-2">Participants</h3>
            <p className="text-2xl font-bold">128</p>
          </div>
          <div className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-lg p-6">
            <h3 className="text-gray-400 text-sm mb-2">Status</h3>
            <p className="text-2xl font-bold text-green-400">In Progress</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
