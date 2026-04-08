import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FiUsers, 
  FiDollarSign, 
  FiCheckCircle, 
  FiShare2, 
  FiBookmark,
  FiSend,
  FiUpload,
  FiClock,
  FiTrendingUp,
  FiX
} from 'react-icons/fi';

const ChallengeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([
    {
      id: 1,
      user: 'Sarah Johnson',
      avatar: 'https://i.pravatar.cc/150?img=1',
      text: 'This looks amazing! Can\'t wait to participate 📷',
      timestamp: '2 hours ago'
    },
    {
      id: 2,
      user: 'Mike Chen',
      avatar: 'https://i.pravatar.cc/150?img=2',
      text: 'The prize pool is incredible. Already working on my submission!',
      timestamp: '5 hours ago'
    },
    {
      id: 3,
      user: 'Emma Davis',
      avatar: 'https://i.pravatar.cc/150?img=3',
      text: 'Love macro photography! This is going to be so much fun.',
      timestamp: '1 day ago'
    }
  ]);
  const [isJoined, setIsJoined] = useState(false);
  const [isWatching, setIsWatching] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [showBoostModal, setShowBoostModal] = useState(false);
  const [showSponsorModal, setShowSponsorModal] = useState(false);

  // Mock challenge data
  const challenge = {
    id: id,
    title: 'Macro Photography Challenge',
    description: 'Capture the intricate beauty of the small world around us. Show us stunning macro photography that reveals details invisible to the naked eye.',
    image: 'https://images.unsplash.com/photo-1452457807411-4979b707c5be',
    badge: 'PRIZE CHALLENGE',
    participants: 234,
    prizePool: '$500',
    status: 'Active',
    deadline: '5 days remaining',
    category: 'Photography',
    difficulty: 'Intermediate',
    rules: [
      'Submissions must be original work',
      'Maximum 3 entries per participant',
      'Images must be at least 2000px wide',
      'No AI-generated content',
      'Must be submitted before deadline'
    ]
  };

  const handleJoin = () => {
    setIsJoined(true);
  };

  const handleWatch = () => {
    setIsWatching(true);
  };

  const handleComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (comment.trim()) {
      setComments([...comments, {
        id: comments.length + 1,
        user: 'You',
        avatar: 'https://i.pravatar.cc/150?img=10',
        text: comment,
        timestamp: 'Just now'
      }]);
      setComment('');
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: challenge.title,
        text: challenge.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
  };

  const handleBoost = () => {
    setShowBoostModal(true);
  };

  const handleSponsor = () => {
    setShowSponsorModal(true);
  };

  const handleSubmitEntry = () => {
    navigate(`/dashboard/submit-entry/${id}`);
  };

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-[1600px] mx-auto p-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative rounded-2xl overflow-hidden mb-8 h-96"
        >
          <img 
            src={challenge.image} 
            alt={challenge.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black" />
          <div className="absolute top-4 right-4 bg-yellow-400 text-black px-4 py-2 rounded-lg font-semibold">
            {challenge.badge}
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Title & Boost */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="flex items-start justify-between mb-4">
                <h1 className="text-4xl font-bold">{challenge.title}</h1>
                <button 
                  onClick={handleBoost}
                  className="px-6 py-2 border border-yellow-400 text-yellow-400 rounded-lg hover:bg-yellow-400 hover:text-black transition flex items-center gap-2"
                >
                  <FiTrendingUp />
                  Boost Challenge
                </button>
              </div>
              <p className="text-gray-400 text-lg mb-6">{challenge.description}</p>
            </motion.div>

            {/* Stats Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="grid md:grid-cols-3 gap-6"
            >
              <div className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl p-6 hover:border-yellow-400/30 transition group">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-yellow-400/10 rounded-lg group-hover:bg-yellow-400/20 transition">
                    <FiUsers className="text-yellow-400" />
                  </div>
                  <div className="text-sm text-gray-400">Participants</div>
                </div>
                <div className="text-2xl font-bold">{challenge.participants}</div>
              </div>

              <div className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl p-6 hover:border-yellow-400/30 transition group">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-yellow-400/10 rounded-lg group-hover:bg-yellow-400/20 transition">
                    <FiDollarSign className="text-yellow-400" />
                  </div>
                  <div className="text-sm text-gray-400">Prize Pool</div>
                </div>
                <div className="text-2xl font-bold">{challenge.prizePool}</div>
              </div>

              <div className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl p-6 hover:border-yellow-400/30 transition group">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-yellow-400/10 rounded-lg group-hover:bg-yellow-400/20 transition">
                    <FiClock className="text-yellow-400" />
                  </div>
                  <div className="text-sm text-gray-400">Status</div>
                </div>
                <div className="text-2xl font-bold">{challenge.deadline}</div>
              </div>
            </motion.div>

            {/* Comments Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl p-8"
            >
              <h3 className="text-xl font-semibold mb-6">Comments ({comments.length})</h3>

              {/* Comment Input */}
              <form onSubmit={handleComment} className="mb-8">
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500" />
                  <div className="flex-1">
                    <input
                      type="text"
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Add a comment..."
                      className="w-full bg-[#111] border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-yellow-400 transition"
                    />
                    <button
                      type="submit"
                      className="mt-2 px-4 py-2 bg-yellow-400 text-black rounded-lg hover:bg-yellow-500 transition flex items-center gap-2"
                    >
                      <FiSend />
                      Post
                    </button>
                  </div>
                </div>
              </form>

              {/* Comments List */}
              <div className="space-y-6">
                {comments.map((c) => (
                  <div key={c.id} className="flex gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold">{c.user}</span>
                        <span className="text-gray-400 text-sm">{c.timestamp}</span>
                      </div>
                      <p className="text-gray-300">{c.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Submissions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl p-8 text-center"
            >
              <FiUpload className="text-5xl mx-auto mb-4 text-gray-400" />
              <h3 className="text-xl font-semibold mb-2">No submissions yet</h3>
              <p className="text-gray-400 mb-6">Be the first to submit your entry!</p>
              <button
                onClick={handleSubmitEntry}
                className="px-6 py-3 bg-yellow-400 text-black rounded-lg hover:bg-yellow-500 transition font-semibold"
              >
                Submit Entry
              </button>
            </motion.div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Join Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-yellow-400/10 to-orange-500/10 border-2 border-yellow-400/30 rounded-xl p-6 shadow-lg shadow-yellow-400/10"
            >
              <h3 className="text-xl font-semibold mb-4">Ready to join?</h3>
              <div className="space-y-3">
                <button
                  onClick={handleJoin}
                  className={`w-full px-6 py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2 ${
                    isJoined
                      ? 'bg-green-500 text-white'
                      : 'bg-yellow-400 text-black hover:bg-yellow-500'
                  }`}
                >
                  {isJoined ? (
                    <>
                      <FiCheckCircle />
                      Joined
                    </>
                  ) : (
                    'Join Challenge'
                  )}
                </button>
                <button
                  onClick={handleWatch}
                  className={`w-full px-6 py-3 rounded-lg font-semibold transition ${
                    isWatching
                      ? 'bg-white/10 border border-white/20'
                      : 'border border-white/10 hover:bg-white/5'
                  }`}
                >
                  {isWatching ? 'Watching' : 'Interested in watching'}
                </button>
              </div>
            </motion.div>

            {/* Sponsorship Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl p-6"
            >
              <h3 className="text-lg font-semibold mb-2">Become a Sponsor</h3>
              <p className="text-gray-400 text-sm mb-4">
                Support this challenge and get your brand featured
              </p>
              <button
                onClick={handleSponsor}
                className="w-full px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition font-semibold"
              >
                Sponsor this challenge
              </button>
            </motion.div>

            {/* Share Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl p-6"
            >
              <h3 className="text-lg font-semibold mb-4">Share</h3>
              <div className="space-y-3">
                <button
                  onClick={handleShare}
                  className="w-full px-6 py-3 border border-white/10 rounded-lg hover:bg-white/5 transition flex items-center justify-center gap-2"
                >
                  <FiShare2 />
                  Share Challenge
                </button>
                <button
                  onClick={handleSave}
                  className={`w-full px-6 py-3 rounded-lg transition flex items-center justify-center gap-2 ${
                    isSaved
                      ? 'bg-yellow-400 text-black'
                      : 'border border-white/10 hover:bg-white/5'
                  }`}
                >
                  <FiBookmark />
                  {isSaved ? 'Saved' : 'Save'}
                </button>
              </div>
            </motion.div>

            {/* Rules Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl p-6"
            >
              <h3 className="text-lg font-semibold mb-4">Rules</h3>
              <ul className="space-y-2">
                {challenge.rules.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm">
                    <FiCheckCircle className="text-yellow-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">{rule}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Challenge Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl p-6"
            >
              <h3 className="text-lg font-semibold mb-4">Challenge Info</h3>
              <div className="space-y-3">
                <div>
                  <div className="text-sm text-gray-400">Category</div>
                  <div className="font-medium">{challenge.category}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-400">Difficulty</div>
                  <div className="font-medium">{challenge.difficulty}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-400">Time Left</div>
                  <div className="font-medium">{challenge.deadline}</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Boost Modal */}
      {showBoostModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl p-8 max-w-md w-full mx-4"
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-2xl font-bold">Boost This Challenge</h3>
              <button onClick={() => setShowBoostModal(false)} className="text-gray-400 hover:text-white">
                <FiX size={24} />
              </button>
            </div>
            <p className="text-gray-400 mb-6">
              Boost this challenge to increase visibility and attract more participants. 
              Your boost helps the challenge reach a wider audience.
            </p>
            <div className="space-y-4">
              <div className="bg-white/5 border border-white/10 rounded-lg p-4">
                <div className="flex justify-between mb-2">
                  <span>Small Boost</span>
                  <span className="font-bold">$10</span>
                </div>
                <div className="text-sm text-gray-400">+100 impressions</div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-lg p-4">
                <div className="flex justify-between mb-2">
                  <span>Medium Boost</span>
                  <span className="font-bold">$25</span>
                </div>
                <div className="text-sm text-gray-400">+500 impressions</div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-lg p-4">
                <div className="flex justify-between mb-2">
                  <span>Large Boost</span>
                  <span className="font-bold">$50</span>
                </div>
                <div className="text-sm text-gray-400">+1000 impressions</div>
              </div>
            </div>
            <button 
              onClick={() => setShowBoostModal(false)}
              className="w-full mt-6 px-6 py-3 bg-yellow-400 text-black rounded-lg hover:bg-yellow-500 transition font-semibold"
            >
              Select Boost Package
            </button>
          </motion.div>
        </div>
      )}

      {/* Sponsor Modal */}
      {showSponsorModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl p-8 max-w-md w-full mx-4"
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-2xl font-bold">Become a Sponsor</h3>
              <button onClick={() => setShowSponsorModal(false)} className="text-gray-400 hover:text-white">
                <FiX size={24} />
              </button>
            </div>
            <p className="text-gray-400 mb-6">
              Sponsor this challenge to get your brand featured and support the creative community.
            </p>
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Company Name</label>
              <input
                type="text"
                placeholder="Your company name"
                className="w-full bg-[#111] border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-yellow-400 transition"
              />
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Sponsorship Amount</label>
              <input
                type="number"
                placeholder="$100"
                className="w-full bg-[#111] border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-yellow-400 transition"
              />
            </div>
            <button 
              onClick={() => setShowSponsorModal(false)}
              className="w-full px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition font-semibold"
            >
              Submit Sponsorship Request
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default ChallengeDetail;
