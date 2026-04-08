import { motion } from 'framer-motion';
import { FaTrophy, FaUsers, FaClock, FaDollarSign, FaArrowLeft } from 'react-icons/fa';
import { useNavigate, useParams } from 'react-router-dom';
import { useState } from 'react';

export default function TournamentDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [isRegistered, setIsRegistered] = useState(false);

  const tournament = {
    id: id || '1',
    title: "Summer Design Championship",
    description: "Compete against the best designers in a multi-round tournament. Show your skills across different design challenges and climb to the top!",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800",
    prize: "$10,000",
    participants: 128,
    maxParticipants: 128,
    startDate: "June 15, 2024",
    endDate: "June 30, 2024",
    status: "Registration Open",
    rounds: [
      { name: "Quarter Finals", date: "June 16-18", description: "Design a brand identity" },
      { name: "Semi Finals", date: "June 21-23", description: "Create a web landing page" },
      { name: "Finals", date: "June 27-30", description: "Complete UX/UI project" }
    ],
    rules: [
      "Must submit original work",
      "Follow design brief specifications",
      "Meet all submission deadlines",
      "No plagiarism or AI-generated content",
      "Professional conduct required"
    ]
  };

  const handleRegister = () => {
    setIsRegistered(true);
    setTimeout(() => {
      alert('Successfully registered for the tournament!');
    }, 300);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <div className="relative h-96">
        <img 
          src={tournament.image} 
          alt={tournament.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black" />
        <div className="absolute top-8 left-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-white hover:text-yellow-400 transition bg-black/50 px-4 py-2 rounded-lg backdrop-blur"
          >
            <FaArrowLeft /> Back
          </button>
        </div>
        <div className="absolute bottom-8 right-8">
          <span className="bg-yellow-400 text-black px-4 py-2 rounded-lg font-semibold">
            {tournament.status}
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Title & Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex items-center gap-4 mb-4">
                <FaTrophy className="text-yellow-400 text-4xl" />
                <h1 className="text-4xl font-bold">{tournament.title}</h1>
              </div>
              <p className="text-gray-400 text-lg leading-relaxed">
                {tournament.description}
              </p>
            </motion.div>

            {/* Stats */}
            <div className="grid md:grid-cols-4 gap-4">
              <div className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-lg p-4 text-center">
                <FaDollarSign className="text-yellow-400 text-2xl mx-auto mb-2" />
                <h3 className="text-gray-400 text-sm">Prize Pool</h3>
                <p className="text-xl font-bold">{tournament.prize}</p>
              </div>
              <div className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-lg p-4 text-center">
                <FaUsers className="text-purple-400 text-2xl mx-auto mb-2" />
                <h3 className="text-gray-400 text-sm">Participants</h3>
                <p className="text-xl font-bold">{tournament.participants}/{tournament.maxParticipants}</p>
              </div>
              <div className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-lg p-4 text-center">
                <FaClock className="text-blue-400 text-2xl mx-auto mb-2" />
                <h3 className="text-gray-400 text-sm">Start Date</h3>
                <p className="text-xl font-bold">{tournament.startDate}</p>
              </div>
              <div className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-lg p-4 text-center">
                <FaClock className="text-green-400 text-2xl mx-auto mb-2" />
                <h3 className="text-gray-400 text-sm">End Date</h3>
                <p className="text-xl font-bold">{tournament.endDate}</p>
              </div>
            </div>

            {/* Tournament Rounds */}
            <div className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-lg p-6">
              <h2 className="text-2xl font-bold mb-6">Tournament Rounds</h2>
              <div className="space-y-4">
                {tournament.rounds.map((round, index) => (
                  <div key={index} className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-semibold text-yellow-400">{round.name}</h3>
                      <span className="text-sm text-gray-400">{round.date}</span>
                    </div>
                    <p className="text-gray-400">{round.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Rules */}
            <div className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-lg p-6">
              <h2 className="text-2xl font-bold mb-4">Tournament Rules</h2>
              <ul className="space-y-2">
                {tournament.rules.map((rule, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-400">
                    <span className="text-yellow-400 mt-1">✓</span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Register Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-yellow-400/10 to-orange-400/10 border-2 border-yellow-400/30 rounded-xl p-6 shadow-lg shadow-yellow-400/20 sticky top-20"
            >
              <h3 className="text-2xl font-bold mb-4">Ready to Compete?</h3>
              <p className="text-gray-300 mb-6">
                Join the tournament and compete for amazing prizes!
              </p>
              
              {isRegistered ? (
                <div className="space-y-3">
                  <div className="bg-green-500/20 border border-green-500/30 rounded-lg p-4 text-center">
                    <p className="text-green-400 font-semibold">✓ Registered</p>
                  </div>
                  <button
                    onClick={() => navigate(`/dashboard/tournament/${id}/bracket`)}
                    className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 rounded-lg transition shadow-lg shadow-yellow-400/20"
                  >
                    View Bracket
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleRegister}
                  className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 rounded-lg transition shadow-lg shadow-yellow-400/20"
                >
                  Register Now
                </button>
              )}
            </motion.div>

            {/* Share Card */}
            <div className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-lg p-6">
              <h3 className="font-semibold mb-4">Share Tournament</h3>
              <div className="space-y-2">
                <button className="w-full bg-white/5 hover:bg-white/10 border border-white/10 py-2 rounded-lg transition">
                  Share on Twitter
                </button>
                <button className="w-full bg-white/5 hover:bg-white/10 border border-white/10 py-2 rounded-lg transition">
                  Copy Link
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
