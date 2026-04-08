import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiHeart, FiMessageCircle, FiShare2, FiAward } from 'react-icons/fi';

export default function ViewEntry() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock entry data
  const entry = {
    id,
    title: 'Sunset Photography Challenge Entry',
    author: 'John Doe',
    challenge: 'Macro Photography Challenge',
    submittedDate: '2 days ago',
    votes: 234,
    comments: 45,
    description: 'Captured this amazing sunset during golden hour. The colors were absolutely breathtaking and I wanted to share this moment with everyone.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
    stats: {
      rank: 3,
      score: 95,
      views: 1234
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-5xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition"
        >
          <FiArrowLeft />
          Back
        </button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Entry Image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative rounded-xl overflow-hidden"
            >
              <img 
                src={entry.image} 
                alt={entry.title}
                className="w-full h-96 object-cover"
              />
              <div className="absolute top-4 right-4 bg-yellow-400 text-black px-4 py-2 rounded-lg font-semibold">
                Rank #{entry.stats.rank}
              </div>
            </motion.div>

            {/* Entry Details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl p-6"
            >
              <h1 className="text-3xl font-bold mb-2">{entry.title}</h1>
              <div className="flex items-center gap-4 text-gray-400 text-sm mb-4">
                <span>by {entry.author}</span>
                <span>•</span>
                <span>{entry.submittedDate}</span>
              </div>
              
              <p className="text-gray-300 mb-6">{entry.description}</p>

              {/* Actions */}
              <div className="flex items-center gap-4">
                <button className="flex items-center gap-2 px-4 py-2 bg-yellow-400 text-black rounded-lg hover:bg-yellow-500 transition">
                  <FiHeart />
                  Vote ({entry.votes})
                </button>
                <button className="flex items-center gap-2 px-4 py-2 border border-white/10 rounded-lg hover:bg-white/5 transition">
                  <FiMessageCircle />
                  Comment ({entry.comments})
                </button>
                <button className="flex items-center gap-2 px-4 py-2 border border-white/10 rounded-lg hover:bg-white/5 transition">
                  <FiShare2 />
                  Share
                </button>
              </div>
            </motion.div>

            {/* Comments Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl p-6"
            >
              <h3 className="text-xl font-semibold mb-4">Comments ({entry.comments})</h3>
              
              {/* Comment Input */}
              <div className="mb-6">
                <textarea
                  placeholder="Add a comment..."
                  className="w-full bg-[#111] border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-yellow-400 transition resize-none"
                  rows={3}
                />
                <button className="mt-2 px-4 py-2 bg-yellow-400 text-black rounded-lg hover:bg-yellow-500 transition">
                  Post Comment
                </button>
              </div>

              {/* Sample Comments */}
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500" />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">User {i}</span>
                        <span className="text-gray-400 text-sm">2 hours ago</span>
                      </div>
                      <p className="text-gray-300 text-sm mt-1">Amazing work! The composition is perfect.</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Stats Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl p-6"
            >
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <FiAward className="text-yellow-400" />
                Entry Stats
              </h3>
              
              <div className="space-y-4">
                <div>
                  <div className="text-gray-400 text-sm">Score</div>
                  <div className="text-2xl font-bold text-yellow-400">{entry.stats.score}/100</div>
                </div>
                <div>
                  <div className="text-gray-400 text-sm">Current Rank</div>
                  <div className="text-2xl font-bold">#{entry.stats.rank}</div>
                </div>
                <div>
                  <div className="text-gray-400 text-sm">Views</div>
                  <div className="text-2xl font-bold">{entry.stats.views}</div>
                </div>
              </div>
            </motion.div>

            {/* Challenge Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl p-6"
            >
              <h3 className="text-lg font-semibold mb-4">Challenge</h3>
              <p className="text-gray-400 mb-4">{entry.challenge}</p>
              <button
                onClick={() => navigate('/dashboard/challenge/1')}
                className="w-full px-4 py-2 border border-yellow-400 text-yellow-400 rounded-lg hover:bg-yellow-400 hover:text-black transition"
              >
                View Challenge
              </button>
            </motion.div>

            {/* Author Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl p-6"
            >
              <h3 className="text-lg font-semibold mb-4">Author</h3>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500" />
                <div>
                  <div className="font-semibold">{entry.author}</div>
                  <div className="text-gray-400 text-sm">12 Wins</div>
                </div>
              </div>
              <button className="w-full px-4 py-2 border border-white/10 rounded-lg hover:bg-white/5 transition">
                View Profile
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
