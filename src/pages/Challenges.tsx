import { motion } from 'framer-motion';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Challenges() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');

  const challenges = [
    {
      id: 1,
      title: 'Sunset Photography Challenge',
      description: 'Capture the perfect golden hour moment',
      image: 'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=800&q=80',
      category: 'Photography',
      difficulty: 'Easy',
      participants: 234,
      prize: '$500',
      deadline: '3 days left'
    },
    {
      id: 2,
      title: 'Urban Architecture',
      description: 'Find beauty in city structures',
      image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&q=80',
      category: 'Photography',
      difficulty: 'Medium',
      participants: 156,
      prize: '$750',
      deadline: '5 days left'
    },
    {
      id: 3,
      title: 'Digital Art Mastery',
      description: 'Create stunning digital artwork',
      image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80',
      category: 'Art',
      difficulty: 'Hard',
      participants: 89,
      prize: '$1000',
      deadline: '7 days left'
    },
    {
      id: 4,
      title: 'Code Golf Challenge',
      description: 'Write the shortest code solution',
      image: 'https://images.unsplash.com/photo-1461988625982-7e46a099bf4f?w=800&q=80',
      category: 'Programming',
      difficulty: 'Medium',
      participants: 312,
      prize: '$600',
      deadline: '2 days left'
    },
    {
      id: 5,
      title: 'Minimalist Design',
      description: 'Less is more - create impactful minimalist designs',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80',
      category: 'Design',
      difficulty: 'Easy',
      participants: 198,
      prize: '$400',
      deadline: '4 days left'
    },
    {
      id: 6,
      title: 'Wildlife Photography',
      description: 'Capture the beauty of nature',
      image: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800&q=80',
      category: 'Photography',
      difficulty: 'Hard',
      participants: 145,
      prize: '$900',
      deadline: '6 days left'
    }
  ];

  const categories = ['all', 'Photography', 'Art', 'Programming', 'Design'];

  const filteredChallenges = filter === 'all' 
    ? challenges 
    : challenges.filter(c => c.category === filter);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-semibold text-yellow-400">All Challenges</h1>
          <p className="text-gray-400 mt-2">Browse and join exciting challenges</p>
        </div>

        <div className="flex gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-lg text-sm transition ${
                filter === cat
                  ? 'bg-yellow-400 text-black font-semibold'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10'
              }`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredChallenges.map((challenge, index) => (
          <motion.div
            key={challenge.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-[#111] border border-white/10 rounded-xl overflow-hidden hover:border-yellow-400/50 transition-all group"
          >
            <div className="relative">
              <img 
                src={challenge.image} 
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" 
              />
              <div className="absolute top-3 right-3 bg-black/70 backdrop-blur px-3 py-1 rounded-full text-xs">
                {challenge.deadline}
              </div>
              <div className="absolute bottom-3 left-3 bg-yellow-400 text-black px-3 py-1 rounded-full text-xs font-semibold">
                {challenge.prize}
              </div>
            </div>

            <div className="p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs bg-purple-500/20 text-purple-400 px-2 py-1 rounded">
                  {challenge.category}
                </span>
                <span className={`text-xs px-2 py-1 rounded ${
                  challenge.difficulty === 'Easy' ? 'bg-green-500/20 text-green-400' :
                  challenge.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                  'bg-red-500/20 text-red-400'
                }`}>
                  {challenge.difficulty}
                </span>
              </div>

              <h3 className="text-lg font-semibold mb-2">{challenge.title}</h3>
              <p className="text-gray-400 text-sm mb-4">{challenge.description}</p>

              <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                <span>👥 {challenge.participants} participants</span>
              </div>

              <button 
                onClick={() => navigate(`/dashboard/challenge/${challenge.id}`)}
                className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 py-2 rounded-lg hover:scale-105 transition-transform font-semibold"
              >
                View Details
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
