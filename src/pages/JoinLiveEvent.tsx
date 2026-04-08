import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiUsers, FiEye, FiMessageCircle, FiSend } from 'react-icons/fi';
import { useState } from 'react';

export default function JoinLiveEvent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { user: 'John Doe', message: 'This is amazing!', time: '2 min ago' },
    { user: 'Jane Smith', message: 'Great content!', time: '1 min ago' },
  ]);

  const handleSendMessage = () => {
    if (message.trim()) {
      setChatMessages([...chatMessages, {
        user: 'You',
        message: message,
        time: 'Just now'
      }]);
      setMessage('');
    }
  };

  console.log('Event ID:', id); // For future use

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <button
          onClick={() => navigate('/dashboard/live-events')}
          className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition"
        >
          <FiArrowLeft />
          Leave Event
        </button>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Video/Content Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Live Indicator */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-between bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl p-4"
            >
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                  <span className="text-red-500 font-semibold">LIVE</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <FiEye />
                  <span>1,234 watching</span>
                </div>
              </div>
              <div className="text-gray-400">Started 15 min ago</div>
            </motion.div>

            {/* Video Stream */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="relative bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl overflow-hidden"
            >
              <div className="aspect-video bg-gradient-to-br from-purple-900 via-blue-900 to-pink-900 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">📹</div>
                  <div className="text-2xl font-bold mb-2">Live Event Stream</div>
                  <div className="text-gray-400">Photography Masterclass - Lighting Techniques</div>
                </div>
              </div>
            </motion.div>

            {/* Event Details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl p-6"
            >
              <h2 className="text-2xl font-bold mb-2">Photography Masterclass: Lighting Techniques</h2>
              <div className="flex items-center gap-4 text-gray-400 mb-4">
                <span>Hosted by: Pro Photographer</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <FiUsers />
                  1,234 participants
                </span>
              </div>
              <p className="text-gray-300">
                Join us for an exclusive masterclass on professional lighting techniques. 
                Learn how to set up perfect lighting for any photography scenario.
              </p>
            </motion.div>
          </div>

          {/* Chat Sidebar */}
          <div className="space-y-6">
            {/* Live Chat */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl overflow-hidden"
            >
              <div className="p-4 border-b border-white/10">
                <h3 className="font-semibold flex items-center gap-2">
                  <FiMessageCircle />
                  Live Chat
                </h3>
              </div>

              {/* Chat Messages */}
              <div className="h-96 overflow-y-auto p-4 space-y-4">
                {chatMessages.map((msg, idx) => (
                  <div key={idx}>
                    <div className="flex items-start gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex-shrink-0" />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-sm">{msg.user}</span>
                          <span className="text-xs text-gray-400">{msg.time}</span>
                        </div>
                        <p className="text-sm text-gray-300">{msg.message}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Chat Input */}
              <div className="p-4 border-t border-white/10">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Type a message..."
                    className="flex-1 bg-[#111] border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-yellow-400 transition"
                  />
                  <button
                    onClick={handleSendMessage}
                    className="bg-yellow-400 text-black p-2 rounded-lg hover:bg-yellow-500 transition"
                  >
                    <FiSend />
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Upcoming Topics */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl p-6"
            >
              <h3 className="font-semibold mb-4">Upcoming Topics</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full mt-2" />
                  <div>
                    <div className="font-medium">Natural Light Setup</div>
                    <div className="text-sm text-gray-400">In 10 minutes</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2" />
                  <div>
                    <div className="font-medium">Studio Lighting</div>
                    <div className="text-sm text-gray-400">In 25 minutes</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2" />
                  <div>
                    <div className="font-medium">Q&A Session</div>
                    <div className="text-sm text-gray-400">In 40 minutes</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Resources */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl p-6"
            >
              <h3 className="font-semibold mb-4">Resources</h3>
              <div className="space-y-2">
                <button className="w-full text-left px-4 py-2 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition text-sm">
                  📄 Download Slides
                </button>
                <button className="w-full text-left px-4 py-2 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition text-sm">
                  📷 Example Photos
                </button>
                <button className="w-full text-left px-4 py-2 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition text-sm">
                  🔗 Equipment List
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
