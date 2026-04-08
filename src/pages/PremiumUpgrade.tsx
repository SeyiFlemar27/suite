import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiCheck, FiZap, FiAward, FiTrendingUp, FiUsers } from 'react-icons/fi';
import { useState } from 'react';

export default function PremiumUpgrade() {
  const navigate = useNavigate();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');

  const handleUpgrade = () => {
    navigate('/dashboard/checkout');
  };

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition"
        >
          <FiArrowLeft />
          Back
        </button>

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <FiZap />
            PREMIUM
          </div>
          <h1 className="text-5xl font-bold mb-4">
            Unlock Your Full Potential
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Get unlimited access to challenges, exclusive features, and join a community of winners
          </p>
        </motion.div>

        {/* Billing Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex justify-center items-center gap-4 mb-12"
        >
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-6 py-3 rounded-lg font-semibold transition ${
              billingCycle === 'monthly'
                ? 'bg-yellow-400 text-black'
                : 'bg-white/5 border border-white/10 hover:bg-white/10'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingCycle('annual')}
            className={`px-6 py-3 rounded-lg font-semibold transition relative ${
              billingCycle === 'annual'
                ? 'bg-yellow-400 text-black'
                : 'bg-white/5 border border-white/10 hover:bg-white/10'
            }`}
          >
            Annual
            <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
              Save 20%
            </span>
          </button>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Free Plan */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl p-8"
          >
            <h3 className="text-2xl font-bold mb-2">Free</h3>
            <div className="text-4xl font-bold mb-6">$0<span className="text-lg text-gray-400">/month</span></div>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3">
                <FiCheck className="text-green-500 flex-shrink-0" />
                <span>5 challenges per month</span>
              </li>
              <li className="flex items-center gap-3">
                <FiCheck className="text-green-500 flex-shrink-0" />
                <span>Basic profile customization</span>
              </li>
              <li className="flex items-center gap-3">
                <FiCheck className="text-green-500 flex-shrink-0" />
                <span>Community access</span>
              </li>
              <li className="flex items-center gap-3 text-gray-500">
                <span className="w-5 h-5 border border-gray-600 rounded flex-shrink-0" />
                <span>Unlimited challenges</span>
              </li>
              <li className="flex items-center gap-3 text-gray-500">
                <span className="w-5 h-5 border border-gray-600 rounded flex-shrink-0" />
                <span>Priority support</span>
              </li>
              <li className="flex items-center gap-3 text-gray-500">
                <span className="w-5 h-5 border border-gray-600 rounded flex-shrink-0" />
                <span>Exclusive tournaments</span>
              </li>
            </ul>

            <button className="w-full px-6 py-3 border border-white/10 rounded-lg hover:bg-white/5 transition">
              Current Plan
            </button>
          </motion.div>

          {/* Premium Plan */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-yellow-400/10 to-orange-500/10 border-2 border-yellow-400 rounded-xl p-8 relative"
          >
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-400 text-black px-4 py-1 rounded-full text-sm font-semibold">
              RECOMMENDED
            </div>

            <h3 className="text-2xl font-bold mb-2">Premium</h3>
            <div className="text-4xl font-bold mb-6">
              ${billingCycle === 'monthly' ? '19.99' : '15.99'}
              <span className="text-lg text-gray-400">/month</span>
            </div>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3">
                <FiCheck className="text-yellow-400 flex-shrink-0" />
                <span className="font-semibold">Unlimited challenges</span>
              </li>
              <li className="flex items-center gap-3">
                <FiCheck className="text-yellow-400 flex-shrink-0" />
                <span className="font-semibold">Advanced profile customization</span>
              </li>
              <li className="flex items-center gap-3">
                <FiCheck className="text-yellow-400 flex-shrink-0" />
                <span className="font-semibold">Priority support 24/7</span>
              </li>
              <li className="flex items-center gap-3">
                <FiCheck className="text-yellow-400 flex-shrink-0" />
                <span className="font-semibold">Exclusive tournaments</span>
              </li>
              <li className="flex items-center gap-3">
                <FiCheck className="text-yellow-400 flex-shrink-0" />
                <span className="font-semibold">Early access to features</span>
              </li>
              <li className="flex items-center gap-3">
                <FiCheck className="text-yellow-400 flex-shrink-0" />
                <span className="font-semibold">Premium badge & recognition</span>
              </li>
            </ul>

            <button
              onClick={handleUpgrade}
              className="w-full px-6 py-3 bg-yellow-400 text-black rounded-lg hover:bg-yellow-500 transition font-semibold shadow-lg shadow-yellow-400/20"
            >
              Upgrade to Premium
            </button>
          </motion.div>
        </div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-center mb-8">What You Get with Premium</h2>
          
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl p-6 text-center">
              <div className="w-12 h-12 bg-yellow-400/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiZap className="text-yellow-400 text-2xl" />
              </div>
              <h3 className="font-semibold mb-2">Unlimited Access</h3>
              <p className="text-sm text-gray-400">Join as many challenges as you want</p>
            </div>

            <div className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl p-6 text-center">
              <div className="w-12 h-12 bg-yellow-400/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiAward className="text-yellow-400 text-2xl" />
              </div>
              <h3 className="font-semibold mb-2">Exclusive Badges</h3>
              <p className="text-sm text-gray-400">Premium-only badges and recognition</p>
            </div>

            <div className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl p-6 text-center">
              <div className="w-12 h-12 bg-yellow-400/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiTrendingUp className="text-yellow-400 text-2xl" />
              </div>
              <h3 className="font-semibold mb-2">Priority Ranking</h3>
              <p className="text-sm text-gray-400">Get featured on leaderboards</p>
            </div>

            <div className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl p-6 text-center">
              <div className="w-12 h-12 bg-yellow-400/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiUsers className="text-yellow-400 text-2xl" />
              </div>
              <h3 className="font-semibold mb-2">Private Community</h3>
              <p className="text-sm text-gray-400">Join premium-only events</p>
            </div>
          </div>
        </motion.div>

        {/* FAQs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl p-8"
        >
          <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold mb-2">Can I cancel anytime?</h3>
              <p className="text-gray-400">Yes, you can cancel your subscription at any time. You'll continue to have access until the end of your billing period.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Do you offer refunds?</h3>
              <p className="text-gray-400">We offer a 14-day money-back guarantee if you're not satisfied with Premium.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">What payment methods do you accept?</h3>
              <p className="text-gray-400">We accept all major credit cards, PayPal, and other secure payment methods.</p>
            </div>
          </div>
        </motion.div>
      </div>


    </div>
  );
}
