import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="min-h-screen text-white overflow-x-hidden"
      style={{
        background: `radial-gradient(circle at center, rgba(80, 70, 255, 0.15), transparent 60%),
                     linear-gradient(to bottom, #0a0a0a, #050505)`
      }}>
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6">
        
        {/* Floating Cards */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="absolute top-20 left-10 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6 text-center hidden md:block"
        >
          <h3 className="text-white text-lg">🎨</h3>
          <p className="text-gray-400 text-sm">Creative Challenges</p>
        </motion.div>

        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.5 }}
          className="absolute bottom-32 left-20 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6 text-center hidden md:block"
        >
          <h3 className="text-white text-lg">🏆</h3>
          <p className="text-gray-400 text-sm">Win Prizes</p>
        </motion.div>

        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 1 }}
          className="absolute top-32 right-20 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6 text-center hidden md:block"
        >
          <h3 className="text-white text-lg">👥</h3>
          <p className="text-gray-400 text-sm">Community</p>
        </motion.div>

        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 1.5 }}
          className="absolute bottom-40 right-32 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6 text-center hidden md:block"
        >
          <h3 className="text-white text-lg">⚡</h3>
          <p className="text-gray-400 text-sm">Daily Updates</p>
        </motion.div>

        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl z-10"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-white">Welcome to </span>
            <span className="bg-gradient-to-r from-[#FFD700] to-[#FFA500] bg-clip-text text-transparent">
              ChallengeSuite
            </span>
          </h1>
          
          <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
            Join thousands of creators, compete in exciting challenges, and showcase your talent to the world. Your next adventure starts here.
          </p>

          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/signup">
              <button className="bg-gradient-to-r from-purple-500 to-indigo-500 px-8 py-4 rounded-lg text-white font-medium shadow-lg shadow-purple-500/30 hover:scale-105 hover:shadow-purple-500/50 transition-all">
                Get Started
              </button>
            </Link>
            
            <Link to="/signin">
              <button className="border border-white/20 px-8 py-4 rounded-lg text-white hover:bg-white/5 transition-all">
                Sign In
              </button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-16 px-6"
      >
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <h2 className="text-4xl font-bold text-purple-400 mb-2">16</h2>
            <p className="text-gray-400 text-sm">Active Users</p>
          </div>
          <div>
            <h2 className="text-4xl font-bold text-purple-400 mb-2">18</h2>
            <p className="text-gray-400 text-sm">Challenges</p>
          </div>
          <div>
            <h2 className="text-4xl font-bold text-purple-400 mb-2">$6,800</h2>
            <p className="text-gray-400 text-sm">In Prizes</p>
          </div>
          <div>
            <h2 className="text-4xl font-bold text-purple-400 mb-2">12</h2>
            <p className="text-gray-400 text-sm">Submissions</p>
          </div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-24 px-6"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            Why Join ChallengeSuite?
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Daily Challenges', description: 'New creative challenges every day to keep your skills sharp and mind active.' },
              { title: 'Win Rewards', description: 'Compete for exciting prizes and recognition in our global community.' },
              { title: 'Global Community', description: 'Connect with creators from around the world and learn from each other.' },
              { title: 'Track Progress', description: 'Monitor your growth with detailed analytics and achievement badges.' },
              { title: 'Expert Feedback', description: 'Get constructive feedback from industry professionals and peers.' },
              { title: 'Flexible Participation', description: 'Join challenges at your own pace, whenever inspiration strikes.' }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 hover:scale-[1.02] transition-all cursor-pointer"
              >
                <h3 className="text-white text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Final CTA Section */}
      <section className="py-24 text-center px-6"
        style={{
          background: 'linear-gradient(to bottom, #0a0a0a, #111)'
        }}>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-gray-400 mb-8">
            Join thousands of creators pushing their creative boundaries every day.
          </p>
          <Link to="/signup">
            <button className="bg-gradient-to-r from-purple-500 to-indigo-500 px-8 py-4 rounded-lg text-white font-medium shadow-lg shadow-purple-500/30 hover:scale-105 hover:shadow-purple-500/50 transition-all">
              Create Free Account
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
