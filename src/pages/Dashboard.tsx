import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Routes, Route, NavLink } from 'react-router-dom';
import Home from './Home';
import Feed from './Feed';
import Favorites from './Favorites';
import Challenges from './Challenges';
import MyChallenges from './MyChallenges';
import CreateChallenge from './CreateChallenge';
import LiveEvents from './LiveEvents';
import Leaderboards from './Leaderboards';
import Tournaments from './Tournaments';
import Winners from './Winners';
import Profile from './Profile';
import ChallengeDetail from './ChallengeDetail';
import ViewEntry from './ViewEntry';
import TournamentBracket from './TournamentBracket';
import TournamentDetail from './dashboard/TournamentDetail';
import JoinLiveEvent from './JoinLiveEvent';
import SubmitEntry from './SubmitEntry';
import PremiumUpgrade from './PremiumUpgrade';
import Checkout from './dashboard/Checkout';

export default function Dashboard() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = () => {
    signOut();
    navigate('/');
  };

  return (
    <div className="flex bg-[#0A0A0A] text-white min-h-screen">
      
      {/* Sidebar */}
      <motion.div
        initial={{ x: -260 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed left-0 top-0 h-screen w-64 bg-[#0d0d0d] border-r border-white/10 p-4 flex flex-col justify-between z-50 overflow-y-auto hide-scrollbar"
      >
        {/* Top Section */}
        <div>
          {/* Logo */}
          <div className="mb-6 flex justify-center">
            <img 
              src="https://res.cloudinary.com/drefcs4o2/image/upload/v1775267495/logo-gold_chstxw.jpg" 
              alt="ChallengeSuite Logo" 
              className="w-16 h-16 rounded-full object-cover shadow-lg shadow-yellow-400/30"
            />
          </div>

          {/* Navigation */}
          <nav className="space-y-1">
            {/* MAIN Section */}
            <div className="mb-4">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-3">
                Main
              </h3>
              <NavLink 
                to="/dashboard" 
                end
                className={({ isActive }) => `
                  flex items-center gap-3 px-4 py-2.5 rounded-lg font-medium transition
                  ${isActive 
                    ? 'bg-yellow-400 text-black shadow-lg shadow-yellow-400/20' 
                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }
                `}
              >
                <span>🏠</span>
                <span>Home</span>
              </NavLink>
              <NavLink 
                to="/dashboard/feed"
                className={({ isActive }) => `
                  flex items-center gap-3 px-4 py-2.5 rounded-lg font-medium transition
                  ${isActive 
                    ? 'bg-yellow-400 text-black shadow-lg shadow-yellow-400/20' 
                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }
                `}
              >
                <span>📰</span>
                <span>Feed</span>
              </NavLink>
              <NavLink 
                to="/dashboard/favorites"
                className={({ isActive }) => `
                  flex items-center gap-3 px-4 py-2.5 rounded-lg font-medium transition
                  ${isActive 
                    ? 'bg-yellow-400 text-black shadow-lg shadow-yellow-400/20' 
                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }
                `}
              >
                <span>⭐</span>
                <span>Favorites</span>
              </NavLink>
            </div>

            {/* CHALLENGES Section */}
            <div className="mb-4">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-3">
                Challenges
              </h3>
              <NavLink 
                to="/dashboard/challenges"
                className={({ isActive }) => `
                  flex items-center gap-3 px-4 py-2.5 rounded-lg font-medium transition
                  ${isActive 
                    ? 'bg-yellow-400 text-black shadow-lg shadow-yellow-400/20' 
                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }
                `}
              >
                <span>🎯</span>
                <span>Challenges</span>
              </NavLink>
              <NavLink 
                to="/dashboard/my-challenges"
                className={({ isActive }) => `
                  flex items-center gap-3 px-4 py-2.5 rounded-lg font-medium transition
                  ${isActive 
                    ? 'bg-yellow-400 text-black shadow-lg shadow-yellow-400/20' 
                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }
                `}
              >
                <span>📋</span>
                <span>My Challenges</span>
              </NavLink>
              <NavLink 
                to="/dashboard/create-challenge"
                className={({ isActive }) => `
                  flex items-center gap-3 px-4 py-2.5 rounded-lg font-medium transition
                  ${isActive 
                    ? 'bg-yellow-400 text-black shadow-lg shadow-yellow-400/20' 
                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }
                `}
              >
                <span>➕</span>
                <span>Create Challenge</span>
              </NavLink>
            </div>

            {/* COMPETITION Section */}
            <div className="mb-4">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-3">
                Competition
              </h3>
              <NavLink 
                to="/dashboard/live-events"
                className={({ isActive }) => `
                  flex items-center gap-3 px-4 py-2.5 rounded-lg font-medium transition
                  ${isActive 
                    ? 'bg-yellow-400 text-black shadow-lg shadow-yellow-400/20' 
                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }
                `}
              >
                <span>🔴</span>
                <span>Live Events</span>
              </NavLink>
              <NavLink 
                to="/dashboard/leaderboards"
                className={({ isActive }) => `
                  flex items-center gap-3 px-4 py-2.5 rounded-lg font-medium transition
                  ${isActive 
                    ? 'bg-yellow-400 text-black shadow-lg shadow-yellow-400/20' 
                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }
                `}
              >
                <span>📊</span>
                <span>Leaderboards</span>
              </NavLink>
              <NavLink 
                to="/dashboard/tournaments"
                className={({ isActive }) => `
                  flex items-center gap-3 px-4 py-2.5 rounded-lg font-medium transition
                  ${isActive 
                    ? 'bg-yellow-400 text-black shadow-lg shadow-yellow-400/20' 
                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }
                `}
              >
                <span>🏅</span>
                <span>Tournaments</span>
              </NavLink>
              <NavLink 
                to="/dashboard/winners"
                className={({ isActive }) => `
                  flex items-center gap-3 px-4 py-2.5 rounded-lg font-medium transition
                  ${isActive 
                    ? 'bg-yellow-400 text-black shadow-lg shadow-yellow-400/20' 
                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }
                `}
              >
                <span>👑</span>
                <span>Winners</span>
              </NavLink>
            </div>

            {/* ACCOUNT Section */}
            <div className="mb-4">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-3">
                Account
              </h3>
              <NavLink 
                to="/dashboard/profile"
                className={({ isActive }) => `
                  flex items-center gap-3 px-4 py-2.5 rounded-lg font-medium transition
                  ${isActive 
                    ? 'bg-yellow-400 text-black shadow-lg shadow-yellow-400/20' 
                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }
                `}
              >
                <span>👤</span>
                <span>Profile</span>
              </NavLink>
            </div>
          </nav>
        </div>

        {/* Bottom Section */}
        <div className="space-y-3 pt-4 border-t border-white/10">
          <button className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 px-4 text-sm hover:bg-white/10 transition flex items-center justify-center gap-2">
            <span>🔔</span>
            <span>Enable Notifications</span>
          </button>

          {!user?.isPremium && (
            <button 
              onClick={() => navigate('/dashboard/premium-upgrade')}
              className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg py-2.5 px-4 text-sm font-semibold hover:scale-105 transition-transform flex items-center justify-center gap-2"
            >
              <span>💎</span>
              <span>Upgrade to Premium</span>
            </button>
          )}

          <div className="pt-3 border-t border-white/10">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center font-bold">
                {user?.name?.charAt(0) || 'U'}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-semibold truncate">{user?.name || 'User'}</p>
                  {user?.isPremium && (
                    <span className="bg-yellow-400 text-black text-xs px-2 py-0.5 rounded-full font-semibold">✓</span>
                  )}
                </div>
                <p className="text-xs text-gray-400 truncate">{user?.email}</p>
              </div>
            </div>
            <button 
              onClick={handleSignOut}
              className="w-full text-red-400 hover:text-red-300 text-sm py-2 hover:bg-red-400/10 rounded transition"
            >
              Sign Out
            </button>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="ml-64 flex-1 p-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Routes>
            <Route index element={<Home />} />
            <Route path="feed" element={<Feed />} />
            <Route path="favorites" element={<Favorites />} />
            <Route path="challenges" element={<Challenges />} />
            <Route path="challenge/:id" element={<ChallengeDetail />} />
            <Route path="my-challenges" element={<MyChallenges />} />
            <Route path="create-challenge" element={<CreateChallenge />} />
            <Route path="live-events" element={<LiveEvents />} />
            <Route path="leaderboards" element={<Leaderboards />} />
            <Route path="tournaments" element={<Tournaments />} />
            <Route path="winners" element={<Winners />} />
            <Route path="profile" element={<Profile />} />
            <Route path="view-entry/:id" element={<ViewEntry />} />
            <Route path="tournament/:id/bracket" element={<TournamentBracket />} />
            <Route path="tournament/:id" element={<TournamentDetail />} />
            <Route path="join-live-event/:id" element={<JoinLiveEvent />} />
            <Route path="submit-entry/:id" element={<SubmitEntry />} />
            <Route path="premium-upgrade" element={<PremiumUpgrade />} />
            <Route path="checkout" element={<Checkout />} />
          </Routes>
        </motion.div>
      </div>
    </div>
  );
}
