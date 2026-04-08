import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function Winners() {
  const navigate = useNavigate();
  const recentWinners = [
    {
      id: 1,
      name: 'Sarah Johnson',
      challenge: 'Sunset Photography Challenge',
      image: 'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=800&q=80',
      prize: '$500',
      date: '2 days ago',
      votes: 342
    },
    {
      id: 2,
      name: 'Mike Chen',
      challenge: 'Urban Architecture',
      image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&q=80',
      prize: '$750',
      date: '5 days ago',
      votes: 428
    },
    {
      id: 3,
      name: 'Emma Davis',
      challenge: 'Digital Art Mastery',
      image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80',
      prize: '$1000',
      date: '1 week ago',
      votes: 567
    },
    {
      id: 4,
      name: 'Alex Thompson',
      challenge: 'Code Golf Challenge',
      image: 'https://images.unsplash.com/photo-1461988625982-7e46a099bf4f?w=800&q=80',
      prize: '$600',
      date: '1 week ago',
      votes: 289
    },
    {
      id: 5,
      name: 'Lisa Wang',
      challenge: 'Minimalist Design',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80',
      prize: '$400',
      date: '2 weeks ago',
      votes: 412
    },
    {
      id: 6,
      name: 'David Park',
      challenge: 'Wildlife Photography',
      image: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800&q=80',
      prize: '$900',
      date: '2 weeks ago',
      votes: 521
    }
  ];

  const hallOfFame = [
    { name: 'Alex Thompson', wins: 23, totalPrizes: '$15,400', avatar: '🥇' },
    { name: 'Sarah Johnson', wins: 19, totalPrizes: '$12,800', avatar: '🥈' },
    { name: 'Mike Chen', wins: 18, totalPrizes: '$11,900', avatar: '🥉' }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold text-yellow-400">Winners Gallery</h1>
        <p className="text-gray-400 mt-2">Celebrate our community's best submissions</p>
      </div>

      {/* Hall of Fame */}
      <div>
        <h2 className="text-xl font-semibold mb-4">🏆 Hall of Fame</h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          {hallOfFame.map((champion, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`rounded-xl p-6 text-center ${
                index === 0
                  ? 'bg-gradient-to-b from-yellow-400/20 to-transparent border-2 border-yellow-400'
                  : index === 1
                  ? 'bg-gradient-to-b from-gray-400/20 to-transparent border-2 border-gray-400'
                  : 'bg-gradient-to-b from-orange-400/20 to-transparent border-2 border-orange-400'
              }`}
            >
              <div className="text-6xl mb-3">{champion.avatar}</div>
              <h3 className="text-xl font-semibold mb-2">{champion.name}</h3>
              <div className="space-y-2">
                <div>
                  <span className="text-gray-400 text-sm">Total Wins: </span>
                  <span className="text-yellow-400 font-bold text-lg">{champion.wins}</span>
                </div>
                <div>
                  <span className="text-gray-400 text-sm">Total Prizes: </span>
                  <span className="text-green-400 font-bold">{champion.totalPrizes}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Recent Winners */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Recent Winners</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentWinners.map((winner, index) => (
            <motion.div
              key={winner.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#111] border border-white/10 rounded-xl overflow-hidden hover:border-yellow-400/50 transition-all group"
            >
              <div className="relative">
                <img 
                  src={winner.image} 
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" 
                />
                <div className="absolute top-3 left-3 bg-yellow-400 text-black px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                  👑 Winner
                </div>
                <div className="absolute top-3 right-3 bg-black/70 backdrop-blur px-3 py-1 rounded-full text-sm">
                  {winner.date}
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4">
                  <div className="text-xl font-bold text-yellow-400">{winner.prize}</div>
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-semibold mb-1">{winner.name}</h3>
                <p className="text-gray-400 text-sm mb-3">{winner.challenge}</p>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">
                    ❤️ {winner.votes} votes
                  </span>
                  <button 
                    onClick={() => navigate(`/dashboard/view-entry/${winner.id}`)}
                    className="text-purple-400 hover:text-purple-300 transition"
                  >
                    View Entry →
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Competition Stats</h2>
        
        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-[#111] border border-white/10 rounded-xl p-6 text-center">
            <div className="text-3xl font-bold text-yellow-400 mb-2">147</div>
            <div className="text-gray-400 text-sm">Total Winners</div>
          </div>
          <div className="bg-[#111] border border-white/10 rounded-xl p-6 text-center">
            <div className="text-3xl font-bold text-green-400 mb-2">$68,500</div>
            <div className="text-gray-400 text-sm">Prizes Awarded</div>
          </div>
          <div className="bg-[#111] border border-white/10 rounded-xl p-6 text-center">
            <div className="text-3xl font-bold text-purple-400 mb-2">3,429</div>
            <div className="text-gray-400 text-sm">Total Submissions</div>
          </div>
          <div className="bg-[#111] border border-white/10 rounded-xl p-6 text-center">
            <div className="text-3xl font-bold text-blue-400 mb-2">89%</div>
            <div className="text-gray-400 text-sm">Satisfaction Rate</div>
          </div>
        </div>
      </div>
    </div>
  );
}
