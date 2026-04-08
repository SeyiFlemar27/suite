import { motion } from 'framer-motion';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function MyChallenges() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('active');

  const myChallenges = [
    {
      id: 1,
      title: 'Sunset Photography Challenge',
      image: 'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=800&q=80',
      status: 'active',
      progress: 75,
      deadline: '2 days left',
      submissions: 3,
      rank: 12
    },
    {
      id: 2,
      title: 'Urban Architecture',
      image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&q=80',
      status: 'active',
      progress: 45,
      deadline: '5 days left',
      submissions: 1,
      rank: 28
    },
    {
      id: 3,
      title: 'Minimalist Design',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80',
      status: 'completed',
      progress: 100,
      deadline: 'Ended',
      submissions: 5,
      rank: 3,
      prize: '$400'
    }
  ];

  const filteredChallenges = activeTab === 'all' 
    ? myChallenges 
    : myChallenges.filter(c => c.status === activeTab);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-yellow-400">My Challenges</h1>
        <p className="text-gray-400 mt-2">Track your active and completed challenges</p>
      </div>

      <div className="flex gap-2 border-b border-white/10 pb-4">
        {['all', 'active', 'completed'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg transition ${
              activeTab === tab
                ? 'bg-yellow-400 text-black font-semibold'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {filteredChallenges.map((challenge, index) => (
          <motion.div
            key={challenge.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-[#111] border border-white/10 rounded-xl overflow-hidden hover:border-yellow-400/50 transition-all"
          >
            <div className="flex gap-6 p-6">
              <img 
                src={challenge.image} 
                className="w-32 h-32 object-cover rounded-lg" 
              />

              <div className="flex-1">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-xl font-semibold mb-1">{challenge.title}</h3>
                    <p className="text-gray-400 text-sm">{challenge.deadline}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    challenge.status === 'active' 
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-gray-500/20 text-gray-400'
                  }`}>
                    {challenge.status}
                  </span>
                </div>

                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">Progress</span>
                    <span className="text-yellow-400 font-semibold">{challenge.progress}%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-yellow-400 to-orange-500"
                      style={{ width: `${challenge.progress}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-6 text-sm">
                  <div>
                    <span className="text-gray-400">Submissions: </span>
                    <span className="text-white font-semibold">{challenge.submissions}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Rank: </span>
                    <span className="text-yellow-400 font-semibold">#{challenge.rank}</span>
                  </div>
                  {challenge.prize && (
                    <div>
                      <span className="text-green-400 font-semibold">Won {challenge.prize}</span>
                    </div>
                  )}
                </div>

                <div className="flex gap-3 mt-4">
                  <button 
                    onClick={() => navigate(`/dashboard/challenge/${challenge.id}`)}
                    className="px-4 py-2 bg-purple-600 rounded-lg hover:bg-purple-700 transition text-sm"
                  >
                    View Details
                  </button>
                  {challenge.status === 'active' && (
                    <button 
                      onClick={() => navigate(`/dashboard/submit-entry/${challenge.id}`)}
                      className="px-4 py-2 bg-yellow-400 text-black rounded-lg hover:bg-yellow-500 transition text-sm font-semibold"
                    >
                      Submit Entry
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredChallenges.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          <p className="text-5xl mb-4">🎯</p>
          <p>No challenges found. Start exploring!</p>
        </div>
      )}
    </div>
  );
}
