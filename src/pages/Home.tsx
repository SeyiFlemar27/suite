import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const trendingChallenges = [
    { id: 1, title: 'Sunset', image: 'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=400&q=80' },
    { id: 2, title: 'Urban', image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=400&q=80' },
    { id: 3, title: 'Nature', image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400&q=80' },
    { id: 4, title: 'Tech', image: 'https://images.unsplash.com/photo-1461988625982-7e46a099bf4f?w=400&q=80' },
    { id: 5, title: 'Design', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&q=80' },
    { id: 6, title: 'Wildlife', image: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=400&q=80' },
    { id: 7, title: 'Food', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80' },
    { id: 8, title: 'Travel', image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&q=80' },
    { id: 9, title: 'Portrait', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80' },
    { id: 10, title: 'Art', image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=400&q=80' }
  ];

  const challengePosts = [
    {
      id: 1,
      title: 'Sunset Photography Challenge',
      description: 'Capture the perfect golden hour moment with stunning sunset photography. Show us your best work!',
      image: 'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=800&q=80',
      prize: '$500',
      participants: 234,
      deadline: '3 days left'
    },
    {
      id: 2,
      title: 'Urban Architecture',
      description: 'Find beauty in city structures and modern architecture. Geometric patterns welcome!',
      image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&q=80',
      prize: '$750',
      participants: 156,
      deadline: '5 days left'
    },
    {
      id: 3,
      title: 'Digital Art Mastery',
      description: 'Create stunning digital artwork that pushes creative boundaries. Any style accepted.',
      image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80',
      prize: '$1000',
      participants: 89,
      deadline: '7 days left'
    }
  ];

  const topPerformers = [
    { name: 'Alex Thompson', points: 1240 },
    { name: 'Sarah Johnson', points: 1180 },
    { name: 'Mike Chen', points: 1050 }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-center"
      >
        <div>
          <h1 className="text-3xl font-semibold text-yellow-400">Dashboard</h1>
          <p className="text-gray-400 mt-2">Welcome back, {user?.name}!</p>
        </div>

        <div className="flex gap-3">
          <button 
            onClick={() => navigate('/dashboard/challenges')}
            className="border border-yellow-400 px-4 py-2 rounded-lg text-yellow-400 hover:bg-yellow-400 hover:text-black transition font-semibold"
          >
            Find Challenge
          </button>
          <button 
            onClick={() => navigate('/dashboard/create-challenge')}
            className="bg-yellow-400 text-black px-4 py-2 rounded-lg hover:bg-yellow-500 transition font-semibold"
          >
            + Create Challenge
          </button>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {[
          { label: 'Active Challenges', value: '0', icon: '🎯' },
          { label: 'Points Earned', value: '0', icon: '⭐' },
          { label: 'Badges Collected', value: '0', icon: '🎖️' }
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-[#111] border border-white/10 rounded-xl p-6 hover:border-yellow-400/50 transition-all"
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="text-3xl">{stat.icon}</span>
              <p className="text-gray-400 text-sm">{stat.label}</p>
            </div>
            <h2 className="text-3xl font-bold">{stat.value}</h2>
          </motion.div>
        ))}
      </div>

      {/* Trending Challenges */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <h2 className="text-xl font-semibold mb-4">🔥 Trending Challenges</h2>
        <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar">
          {trendingChallenges.map((challenge, i) => (
            <motion.div
              key={challenge.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="text-center min-w-[80px] cursor-pointer group"
              onClick={() => navigate(`/dashboard/challenge/${challenge.id}`)}
            >
              <div className="w-16 h-16 rounded-full border-2 border-yellow-400 overflow-hidden mb-2 group-hover:scale-110 transition-transform">
                <img src={challenge.image} className="w-full h-full object-cover" />
              </div>
              <p className="text-xs text-gray-400 group-hover:text-yellow-400 transition">{challenge.title}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - Challenge Posts */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-semibold">Featured Challenges</h2>
          
          {challengePosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="bg-[#111] border border-white/10 rounded-xl overflow-hidden hover:border-yellow-400/50 transition-all"
            >
              <div className="relative">
                <img src={post.image} className="w-full h-64 object-cover" />
                <div className="absolute top-3 right-3 bg-black/70 backdrop-blur px-3 py-1 rounded-full text-sm">
                  {post.deadline}
                </div>
                <div className="absolute bottom-3 left-3 bg-yellow-400 text-black px-3 py-1 rounded-full text-sm font-bold">
                  {post.prize}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{post.description}</p>

                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-400">👥 {post.participants} participants</span>
                </div>

                <button 
                  onClick={() => navigate(`/dashboard/challenge/${post.id}`)}
                  className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 py-3 rounded-lg hover:scale-105 transition-transform font-semibold"
                >
                  View Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Right Sidebar - Widgets */}
        <div className="space-y-6">
          {/* Top Performers */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-[#111] border border-white/10 rounded-xl p-5"
          >
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <span>🏆</span>
              Top Performers
            </h3>
            
            <div className="space-y-3">
              {topPerformers.map((user, i) => (
                <div key={i} className="flex justify-between items-center text-sm hover:bg-white/5 p-2 rounded transition">
                  <div className="flex items-center gap-2">
                    <span className="text-yellow-400 font-bold">#{i + 1}</span>
                    <span>{user.name}</span>
                  </div>
                  <span className="text-yellow-400 font-semibold">{user.points} pts</span>
                </div>
              ))}
            </div>

            <button 
              onClick={() => navigate('/dashboard/leaderboards')}
              className="w-full mt-4 border border-white/10 py-2 rounded-lg hover:bg-white/5 transition text-sm"
            >
              View All
            </button>
          </motion.div>

          {/* Recent Badges */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-[#111] border border-white/10 rounded-xl p-5"
          >
            <h3 className="font-semibold mb-4">Recent Badges</h3>
            <div className="text-center py-8 text-gray-400">
              <p className="text-4xl mb-2">🎖️</p>
              <p className="text-sm">No badges yet</p>
              <p className="text-xs mt-1">Start participating to earn badges!</p>
            </div>
          </motion.div>

          {/* Your Activity */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-gradient-to-br from-purple-600/20 to-transparent border border-purple-400/30 rounded-xl p-5"
          >
            <h3 className="font-semibold mb-4">Your Activity</h3>
            
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Challenges Joined</span>
                <span className="font-semibold">0</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Submissions</span>
                <span className="font-semibold">0</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Current Streak</span>
                <span className="font-semibold text-yellow-400">0 days 🔥</span>
              </div>
            </div>

            <button 
              onClick={() => navigate('/dashboard/my-challenges')}
              className="w-full mt-4 bg-purple-600 py-2 rounded-lg hover:bg-purple-700 transition text-sm font-semibold"
            >
              View My Challenges
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
