import { motion } from 'framer-motion';
import { useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { FiCamera, FiLock, FiShield, FiBell, FiCheck, FiX } from 'react-icons/fi';

export default function Profile() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [profileImage, setProfileImage] = useState<string>('');
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    bio: 'Creative enthusiast passionate about photography and design',
    location: 'San Francisco, CA',
    website: 'https://example.com'
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const stats = [
    { label: 'Challenges Joined', value: 12, icon: '🎯' },
    { label: 'Challenges Won', value: 3, icon: '🏆' },
    { label: 'Total Points', value: 2450, icon: '⭐' },
    { label: 'Badges Earned', value: 8, icon: '🎖️' }
  ];

  const badges = [
    { name: 'First Win', icon: '🥇', earned: true },
    { name: 'Speed Demon', icon: '⚡', earned: true },
    { name: 'Perfect Score', icon: '💯', earned: true },
    { name: 'Team Player', icon: '🤝', earned: false },
    { name: 'Streak Master', icon: '🔥', earned: true },
    { name: 'Top 10', icon: '🌟', earned: true }
  ];

  const recentActivity = [
    { action: 'Won', challenge: 'Sunset Photography', date: '2 days ago', points: '+500' },
    { action: 'Joined', challenge: 'Urban Architecture', date: '5 days ago', points: '+0' },
    { action: 'Submitted', challenge: 'Digital Art', date: '1 week ago', points: '+100' }
  ];

  const handleSave = () => {
    setIsEditing(false);
    alert('Profile updated successfully! 🎉');
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    if (passwordData.newPassword.length < 6) {
      alert('Password must be at least 6 characters long!');
      return;
    }
    alert('Password changed successfully! 🎉');
    setShowPasswordModal(false);
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-semibold text-yellow-400">Profile</h1>
          <p className="text-gray-400 mt-2">Manage your account and view your stats</p>
        </div>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="bg-yellow-400 text-black px-6 py-2 rounded-lg font-semibold hover:bg-yellow-500 transition"
        >
          {isEditing ? 'Cancel' : 'Edit Profile'}
        </button>
      </div>

      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#111] border border-white/10 rounded-xl p-8"
      >
        <div className="flex items-start gap-8">
          {/* Profile Picture */}
          <div className="relative">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-6xl overflow-hidden">
              {profileImage ? (
                <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                '👤'
              )}
            </div>
            {isEditing && (
              <button
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-0 right-0 bg-yellow-400 text-black p-2 rounded-full hover:bg-yellow-500 transition shadow-lg"
              >
                <FiCamera className="w-5 h-5" />
              </button>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </div>

          <div className="flex-1">
            {isEditing ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Name</label>
                  <input
                    type="text"
                    value={profileData.name}
                    onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-xl font-semibold focus:border-yellow-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Email</label>
                  <input
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:border-yellow-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Bio</label>
                  <textarea
                    value={profileData.bio}
                    onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                    rows={3}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 resize-none focus:border-yellow-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Location</label>
                  <input
                    type="text"
                    value={profileData.location}
                    onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:border-yellow-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Website</label>
                  <input
                    type="url"
                    value={profileData.website}
                    onChange={(e) => setProfileData({ ...profileData, website: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:border-yellow-400 focus:outline-none"
                  />
                </div>
                <button
                  onClick={handleSave}
                  className="bg-purple-600 px-6 py-2 rounded-lg hover:bg-purple-700 transition"
                >
                  Save Changes
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold mb-2">{profileData.name}</h2>
                <p className="text-gray-400 mb-4">{profileData.email}</p>
                <p className="text-gray-300 mb-4">{profileData.bio}</p>
                <div className="flex gap-6 text-sm text-gray-400">
                  <span>📍 {profileData.location}</span>
                  <span>🌐 {profileData.website}</span>
                </div>
              </>
            )}
          </div>
        </div>
      </motion.div>

      {/* Account Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-[#111] border border-white/10 rounded-xl p-8"
      >
        <h2 className="text-xl font-semibold mb-6">Account Settings</h2>
        
        <div className="space-y-6">
          {/* Email Notifications */}
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-yellow-400/10 rounded-lg flex items-center justify-center">
                <FiBell className="w-6 h-6 text-yellow-400" />
              </div>
              <div>
                <h3 className="font-semibold">Email Notifications</h3>
                <p className="text-sm text-gray-400">Receive updates about challenges and winners</p>
              </div>
            </div>
            <button
              onClick={() => setEmailNotifications(!emailNotifications)}
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                emailNotifications
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                  : 'bg-gray-700 text-gray-400 border border-gray-600'
              }`}
            >
              {emailNotifications ? (
                <span className="flex items-center gap-2">
                  <FiCheck /> Enabled
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <FiX /> Disabled
                </span>
              )}
            </button>
          </div>

          {/* Privacy Settings */}
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-400/10 rounded-lg flex items-center justify-center">
                <FiShield className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <h3 className="font-semibold">Privacy Settings</h3>
                <p className="text-sm text-gray-400">Manage who can see your profile</p>
              </div>
            </div>
            <button
              onClick={() => setShowPrivacyModal(true)}
              className="px-4 py-2 rounded-lg font-semibold bg-purple-600 hover:bg-purple-700 transition"
            >
              Manage
            </button>
          </div>

          {/* Change Password */}
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-red-400/10 rounded-lg flex items-center justify-center">
                <FiLock className="w-6 h-6 text-red-400" />
              </div>
              <div>
                <h3 className="font-semibold">Change Password</h3>
                <p className="text-sm text-gray-400">Update your account password</p>
              </div>
            </div>
            <button
              onClick={() => setShowPasswordModal(true)}
              className="px-4 py-2 rounded-lg font-semibold bg-red-600 hover:bg-red-700 transition"
            >
              Change
            </button>
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-[#111] border border-white/10 rounded-xl p-8"
      >
        <h2 className="text-xl font-semibold mb-6">Your Stats</h2>
        
        <div className="grid md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl mb-2">{stat.icon}</div>
              <div className="text-3xl font-bold text-yellow-400">{stat.value}</div>
              <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Badges */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-[#111] border border-white/10 rounded-xl p-8"
      >
        <h2 className="text-xl font-semibold mb-6">Badge Collection</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {badges.map((badge) => (
            <div
              key={badge.name}
              className={`text-center p-4 rounded-xl border transition ${
                badge.earned
                  ? 'bg-yellow-400/10 border-yellow-400/30'
                  : 'bg-white/5 border-white/10 opacity-50'
              }`}
            >
              <div className="text-4xl mb-2">{badge.icon}</div>
              <div className="text-sm font-semibold">{badge.name}</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-[#111] border border-white/10 rounded-xl p-8"
      >
        <h2 className="text-xl font-semibold mb-6">Recent Activity</h2>
        
        <div className="space-y-4">
          {recentActivity.map((activity, index) => (
            <div key={index} className="flex justify-between items-center p-4 bg-white/5 rounded-lg">
              <div className="flex items-center gap-4">
                <div className={`px-3 py-1 rounded-full text-sm ${
                  activity.action === 'Won' ? 'bg-green-500/20 text-green-400' :
                  activity.action === 'Joined' ? 'bg-blue-500/20 text-blue-400' :
                  'bg-purple-500/20 text-purple-400'
                }`}>
                  {activity.action}
                </div>
                <div>
                  <div className="font-semibold">{activity.challenge}</div>
                  <div className="text-sm text-gray-400">{activity.date}</div>
                </div>
              </div>
              <div className={`font-bold ${
                activity.points.includes('+') && parseInt(activity.points) > 0
                  ? 'text-green-400'
                  : 'text-gray-400'
              }`}>
                {activity.points}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Password Change Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-[#0B0B0B] border border-white/10 rounded-xl p-8 max-w-md w-full mx-4"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold">Change Password</h3>
              <button
                onClick={() => setShowPasswordModal(false)}
                className="text-gray-400 hover:text-white"
              >
                <FiX className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handlePasswordChange} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Current Password</label>
                <input
                  type="password"
                  value={passwordData.currentPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                  className="w-full bg-[#111] border border-[#1A1A1A] rounded-lg px-4 py-3 focus:border-yellow-400 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">New Password</label>
                <input
                  type="password"
                  value={passwordData.newPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                  className="w-full bg-[#111] border border-[#1A1A1A] rounded-lg px-4 py-3 focus:border-yellow-400 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">Confirm New Password</label>
                <input
                  type="password"
                  value={passwordData.confirmPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                  className="w-full bg-[#111] border border-[#1A1A1A] rounded-lg px-4 py-3 focus:border-yellow-400 focus:outline-none"
                  required
                />
              </div>

              <div className="flex gap-4 mt-6">
                <button
                  type="button"
                  onClick={() => setShowPasswordModal(false)}
                  className="flex-1 border border-[#1A1A1A] rounded-lg py-3 hover:bg-white/5 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-red-600 rounded-lg py-3 hover:bg-red-700 transition"
                >
                  Change Password
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Privacy Settings Modal */}
      {showPrivacyModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-[#0B0B0B] border border-white/10 rounded-xl p-8 max-w-md w-full mx-4"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold">Privacy Settings</h3>
              <button
                onClick={() => setShowPrivacyModal(false)}
                className="text-gray-400 hover:text-white"
              >
                <FiX className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold">Public Profile</span>
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
                </div>
                <p className="text-sm text-gray-400">Allow others to view your profile</p>
              </div>

              <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold">Show Activity</span>
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
                </div>
                <p className="text-sm text-gray-400">Display your recent activity publicly</p>
              </div>

              <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold">Show Stats</span>
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
                </div>
                <p className="text-sm text-gray-400">Display your stats on leaderboards</p>
              </div>
            </div>

            <button
              onClick={() => {
                setShowPrivacyModal(false);
                alert('Privacy settings updated! 🎉');
              }}
              className="w-full mt-6 bg-purple-600 rounded-lg py-3 hover:bg-purple-700 transition"
            >
              Save Settings
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
}
