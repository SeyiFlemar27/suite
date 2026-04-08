import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function LiveEvents() {
  const navigate = useNavigate();
  const [reminders, setReminders] = useState<number[]>([]);
  const liveEvents = [
    {
      id: 1,
      title: '🔴 Speed Design Challenge',
      description: 'Create a landing page in 60 minutes',
      viewers: 1243,
      startTime: 'Now',
      host: 'Sarah Johnson',
      category: 'Design'
    },
    {
      id: 2,
      title: '🔴 Code Battle Royale',
      description: 'Solve algorithms faster than your opponents',
      viewers: 892,
      startTime: 'Now',
      host: 'Mike Chen',
      category: 'Programming'
    },
    {
      id: 3,
      title: '⏰ Photo Marathon',
      description: 'Capture 10 different themes in 2 hours',
      viewers: 0,
      startTime: 'In 30 minutes',
      host: 'Emma Davis',
      category: 'Photography'
    }
  ];

  const upcomingEvents = [
    {
      id: 4,
      title: 'Digital Art Showdown',
      description: 'Live art competition with real-time voting',
      date: 'Tomorrow, 2:00 PM',
      participants: 45,
      prize: '$1000'
    },
    {
      id: 5,
      title: 'UI/UX Sprint',
      description: 'Design a mobile app interface in 90 minutes',
      date: 'Friday, 6:00 PM',
      participants: 67,
      prize: '$750'
    }
  ];

  const handleSetReminder = (eventId: number) => {
    setReminders([...reminders, eventId]);
    alert('Reminder set! You\'ll be notified when the event starts.');
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold text-yellow-400">Live Events</h1>
        <p className="text-gray-400 mt-2">Join real-time competitions and watch live</p>
      </div>

      {/* Live Now */}
      <div>
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
          Live Now
        </h2>

        <div className="space-y-4">
          {liveEvents.filter(e => e.startTime === 'Now').map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-r from-red-500/10 to-transparent border border-red-500/30 rounded-xl p-6 hover:border-red-500/50 transition-all"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">{event.title}</h3>
                  <p className="text-gray-400 mb-3">{event.description}</p>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="flex items-center gap-2">
                      <span className="text-red-400">👁️</span>
                      <span>{event.viewers.toLocaleString()} watching</span>
                    </span>
                    <span className="text-gray-400">Host: {event.host}</span>
                    <span className="bg-purple-500/20 text-purple-400 px-2 py-1 rounded text-xs">
                      {event.category}
                    </span>
                  </div>
                </div>

                <button 
                  onClick={() => navigate(`/dashboard/join-live-event/${event.id}`)}
                  className="bg-red-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-600 transition whitespace-nowrap ml-4"
                >
                  Join Live 🔴
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Starting Soon */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Starting Soon</h2>

        <div className="space-y-4">
          {liveEvents.filter(e => e.startTime !== 'Now').map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#111] border border-white/10 rounded-xl p-6 hover:border-yellow-400/50 transition-all"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">{event.title}</h3>
                  <p className="text-gray-400 mb-3">{event.description}</p>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-yellow-400">⏰ {event.startTime}</span>
                    <span className="text-gray-400">Host: {event.host}</span>
                  </div>
                </div>

                <button 
                  onClick={() => handleSetReminder(event.id)}
                  className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition whitespace-nowrap ml-4"
                >
                  {reminders.includes(event.id) ? '✓ Reminder Set' : 'Set Reminder'}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Upcoming Events */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Upcoming Events</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {upcomingEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#111] border border-white/10 rounded-xl p-6 hover:border-yellow-400/50 transition-all"
            >
              <h3 className="text-lg font-semibold mb-2">{event.title}</h3>
              <p className="text-gray-400 text-sm mb-4">{event.description}</p>
              
              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-400">Date:</span>
                  <span>{event.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Participants:</span>
                  <span>{event.participants} registered</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Prize:</span>
                  <span className="text-yellow-400 font-semibold">{event.prize}</span>
                </div>
              </div>

              <button 
                onClick={() => navigate(`/dashboard/join-live-event/${event.id}`)}
                className="w-full bg-purple-600 py-2 rounded-lg hover:bg-purple-700 transition"
              >
                Register Now
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
