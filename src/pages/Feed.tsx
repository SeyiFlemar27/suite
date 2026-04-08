import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function Feed() {
  const navigate = useNavigate();
  const feedItems = [
    {
      id: 1,
      user: 'Sarah Johnson',
      challenge: 'Sunset Photography',
      image: 'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=800&q=80',
      likes: 124,
      comments: 18,
      time: '2 hours ago'
    },
    {
      id: 2,
      user: 'Mike Chen',
      challenge: 'Urban Architecture',
      image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&q=80',
      likes: 89,
      comments: 12,
      time: '4 hours ago'
    },
    {
      id: 3,
      user: 'Emma Davis',
      challenge: 'Nature Macro',
      image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80',
      likes: 156,
      comments: 24,
      time: '6 hours ago'
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-yellow-400">Feed</h1>
        <p className="text-gray-400 mt-2">See what others are creating</p>
      </div>

      <div className="space-y-6">
        {feedItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-[#111] border border-white/10 rounded-xl overflow-hidden hover:border-yellow-400/50 transition-all"
          >
            <div className="p-5 flex items-center gap-3 border-b border-white/10">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500" />
              <div>
                <h3 className="font-semibold">{item.user}</h3>
                <p className="text-xs text-gray-400">{item.time}</p>
              </div>
            </div>

            <img src={item.image} className="w-full h-96 object-cover" />

            <div className="p-5">
              <button 
                onClick={() => navigate(`/dashboard/challenge/${item.id}`)}
                className="text-lg font-semibold mb-3 hover:text-yellow-400 transition text-left"
              >
                {item.challenge}
              </button>
              
              <div className="flex items-center gap-6 text-gray-400 text-sm">
                <button className="flex items-center gap-2 hover:text-yellow-400 transition">
                  <span>❤️</span>
                  <span>{item.likes}</span>
                </button>
                <button className="flex items-center gap-2 hover:text-yellow-400 transition">
                  <span>💬</span>
                  <span>{item.comments}</span>
                </button>
                <button className="flex items-center gap-2 hover:text-yellow-400 transition">
                  <span>🔗</span>
                  <span>Share</span>
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
