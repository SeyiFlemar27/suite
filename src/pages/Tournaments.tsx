import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function Tournaments() {
  const navigate = useNavigate();
  const tournaments = [
    {
      id: 1,
      title: 'Summer Design Championship',
      description: 'Multi-round design competition with elimination rounds',
      status: 'active',
      participants: 256,
      prize: '$5000',
      rounds: 4,
      currentRound: 2,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
      endDate: 'Aug 30, 2024'
    },
    {
      id: 2,
      title: 'Code Masters League',
      description: 'Weekly coding challenges leading to grand finale',
      status: 'active',
      participants: 512,
      prize: '$10000',
      rounds: 8,
      currentRound: 5,
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80',
      endDate: 'Sep 15, 2024'
    },
    {
      id: 3,
      title: 'Photography Pro Series',
      description: 'Season-long photography competition',
      status: 'upcoming',
      participants: 0,
      prize: '$7500',
      rounds: 6,
      currentRound: 0,
      image: 'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=800&q=80',
      startDate: 'Sep 1, 2024'
    }
  ];

  const pastWinners = [
    { name: 'Alex Thompson', tournament: 'Spring Design Cup', prize: '$3000', year: 2024 },
    { name: 'Sarah Johnson', tournament: 'Winter Code Battle', prize: '$5000', year: 2023 },
    { name: 'Mike Chen', tournament: 'Fall Photo Challenge', prize: '$2500', year: 2023 }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold text-yellow-400">Tournaments</h1>
        <p className="text-gray-400 mt-2">Compete in multi-round championships for big prizes</p>
      </div>

      {/* Active Tournaments */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Active Tournaments</h2>
        
        <div className="space-y-6">
          {tournaments.filter(t => t.status === 'active').map((tournament, index) => (
            <motion.div
              key={tournament.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#111] border border-white/10 rounded-xl overflow-hidden hover:border-yellow-400/50 transition-all"
            >
              <div className="flex gap-6">
                <img 
                  src={tournament.image} 
                  className="w-64 h-48 object-cover" 
                />

                <div className="flex-1 p-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-2xl font-semibold mb-2">{tournament.title}</h3>
                      <p className="text-gray-400">{tournament.description}</p>
                    </div>
                    <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm font-semibold">
                      Active
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-4 my-4">
                    <div className="bg-white/5 rounded-lg p-3 text-center">
                      <div className="text-2xl font-bold text-yellow-400">{tournament.prize}</div>
                      <div className="text-xs text-gray-400 mt-1">Total Prize</div>
                    </div>
                    <div className="bg-white/5 rounded-lg p-3 text-center">
                      <div className="text-2xl font-bold">{tournament.participants}</div>
                      <div className="text-xs text-gray-400 mt-1">Participants</div>
                    </div>
                    <div className="bg-white/5 rounded-lg p-3 text-center">
                      <div className="text-2xl font-bold">{tournament.currentRound}/{tournament.rounds}</div>
                      <div className="text-xs text-gray-400 mt-1">Rounds</div>
                    </div>
                    <div className="bg-white/5 rounded-lg p-3 text-center">
                      <div className="text-sm font-bold">{tournament.endDate}</div>
                      <div className="text-xs text-gray-400 mt-1">End Date</div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-400">Tournament Progress</span>
                      <span className="text-yellow-400 font-semibold">
                        Round {tournament.currentRound} of {tournament.rounds}
                      </span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-yellow-400 to-orange-500"
                        style={{ width: `${(tournament.currentRound / tournament.rounds) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button 
                      onClick={() => navigate(`/dashboard/tournament/${tournament.id}/bracket`)}
                      className="flex-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-black py-3 rounded-lg font-semibold hover:scale-105 transition-transform"
                    >
                      View Bracket
                    </button>
                    <button 
                      onClick={() => navigate(`/dashboard/tournament/${tournament.id}`)}
                      className="px-6 bg-purple-600 py-3 rounded-lg hover:bg-purple-700 transition"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Upcoming Tournaments */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Upcoming Tournaments</h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          {tournaments.filter(t => t.status === 'upcoming').map((tournament, index) => (
            <motion.div
              key={tournament.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#111] border border-white/10 rounded-xl overflow-hidden hover:border-yellow-400/50 transition-all"
            >
              <img src={tournament.image} className="w-full h-48 object-cover" />
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-semibold">{tournament.title}</h3>
                  <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm font-semibold">
                    Soon
                  </span>
                </div>
                
                <p className="text-gray-400 text-sm mb-4">{tournament.description}</p>

                <div className="grid grid-cols-3 gap-3 mb-4 text-center text-sm">
                  <div>
                    <div className="text-yellow-400 font-bold">{tournament.prize}</div>
                    <div className="text-gray-400 text-xs">Prize Pool</div>
                  </div>
                  <div>
                    <div className="font-bold">{tournament.rounds}</div>
                    <div className="text-gray-400 text-xs">Rounds</div>
                  </div>
                  <div>
                    <div className="font-bold">{tournament.startDate}</div>
                    <div className="text-gray-400 text-xs">Start Date</div>
                  </div>
                </div>

                <button 
                  onClick={() => navigate(`/dashboard/tournament/${tournament.id}`)}
                  className="w-full bg-yellow-400 text-black py-2 rounded-lg font-semibold hover:bg-yellow-500 transition"
                >
                  Register Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Past Winners */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Past Champions</h2>
        
        <div className="bg-[#111] border border-white/10 rounded-xl p-6">
          <div className="space-y-4">
            {pastWinners.map((winner, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-between p-4 bg-white/5 rounded-lg hover:bg-white/10 transition"
              >
                <div className="flex items-center gap-4">
                  <div className="text-3xl">🏆</div>
                  <div>
                    <h4 className="font-semibold">{winner.name}</h4>
                    <p className="text-sm text-gray-400">{winner.tournament} • {winner.year}</p>
                  </div>
                </div>
                <div className="text-xl font-bold text-yellow-400">{winner.prize}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
