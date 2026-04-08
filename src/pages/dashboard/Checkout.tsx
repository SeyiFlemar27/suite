import { motion } from 'framer-motion';
import { useState } from 'react';
import { FaPaypal, FaUniversity, FaCheckCircle, FaArrowLeft } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Checkout() {
  const navigate = useNavigate();
  const { updateUserPremium } = useAuth();
  const [paymentMethod, setPaymentMethod] = useState<'paypal' | 'bank'>('paypal');
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    cardName: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    accountName: '',
    accountNumber: '',
    routingNumber: '',
    bankName: ''
  });

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate payment processing
    setTimeout(() => {
      updateUserPremium(true);
      setShowSuccess(true);
      
      setTimeout(() => {
        navigate('/dashboard');
      }, 3000);
    }, 1500);
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-8">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center max-w-md"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <FaCheckCircle className="text-white text-5xl" />
          </motion.div>
          <h2 className="text-3xl font-bold mb-4">Payment Successful!</h2>
          <p className="text-gray-400 mb-4">
            Welcome to Premium! You now have access to all premium features.
          </p>
          <div className="bg-yellow-400/10 border border-yellow-400/30 rounded-lg p-4 inline-block">
            <span className="text-yellow-400 font-semibold">✓ Premium Member</span>
          </div>
          <p className="text-sm text-gray-500 mt-6">Redirecting to dashboard...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-400 hover:text-yellow-400 mb-6 transition"
        >
          <FaArrowLeft /> Back
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid md:grid-cols-2 gap-8"
        >
          {/* Payment Form */}
          <div>
            <h1 className="text-3xl font-bold mb-2">Complete Your Payment</h1>
            <p className="text-gray-400 mb-8">Choose your preferred payment method</p>

            {/* Payment Method Selection */}
            <div className="flex gap-4 mb-6">
              <button
                onClick={() => setPaymentMethod('paypal')}
                className={`flex-1 py-4 rounded-lg border-2 transition ${
                  paymentMethod === 'paypal'
                    ? 'border-yellow-400 bg-yellow-400/10'
                    : 'border-white/10 bg-white/5'
                }`}
              >
                <FaPaypal className="text-3xl mx-auto mb-2" />
                <p className="font-semibold">PayPal</p>
              </button>
              <button
                onClick={() => setPaymentMethod('bank')}
                className={`flex-1 py-4 rounded-lg border-2 transition ${
                  paymentMethod === 'bank'
                    ? 'border-yellow-400 bg-yellow-400/10'
                    : 'border-white/10 bg-white/5'
                }`}
              >
                <FaUniversity className="text-3xl mx-auto mb-2" />
                <p className="font-semibold">Bank Transfer</p>
              </button>
            </div>

            {/* Payment Form */}
            <form onSubmit={handlePayment} className="space-y-6">
              {paymentMethod === 'paypal' ? (
                <div className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-lg p-6">
                  <h3 className="font-semibold mb-4">PayPal Payment</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">PayPal Email</label>
                      <input
                        type="email"
                        required
                        placeholder="your@email.com"
                        className="w-full bg-[#111] border border-[#1A1A1A] rounded-lg px-4 py-3 focus:outline-none focus:border-yellow-400 focus:shadow-[0_0_10px_rgba(255,215,0,0.3)] transition"
                      />
                    </div>
                    <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 text-sm">
                      <p className="text-blue-400">
                        You will be redirected to PayPal to complete your payment securely.
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-lg p-6">
                  <h3 className="font-semibold mb-4">Bank Transfer Details</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Account Holder Name</label>
                      <input
                        type="text"
                        required
                        value={formData.accountName}
                        onChange={(e) => setFormData({...formData, accountName: e.target.value})}
                        placeholder="John Doe"
                        className="w-full bg-[#111] border border-[#1A1A1A] rounded-lg px-4 py-3 focus:outline-none focus:border-yellow-400 focus:shadow-[0_0_10px_rgba(255,215,0,0.3)] transition"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Account Number</label>
                      <input
                        type="text"
                        required
                        value={formData.accountNumber}
                        onChange={(e) => setFormData({...formData, accountNumber: e.target.value})}
                        placeholder="1234567890"
                        className="w-full bg-[#111] border border-[#1A1A1A] rounded-lg px-4 py-3 focus:outline-none focus:border-yellow-400 focus:shadow-[0_0_10px_rgba(255,215,0,0.3)] transition"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Routing Number</label>
                      <input
                        type="text"
                        required
                        value={formData.routingNumber}
                        onChange={(e) => setFormData({...formData, routingNumber: e.target.value})}
                        placeholder="021000021"
                        className="w-full bg-[#111] border border-[#1A1A1A] rounded-lg px-4 py-3 focus:outline-none focus:border-yellow-400 focus:shadow-[0_0_10px_rgba(255,215,0,0.3)] transition"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Bank Name</label>
                      <input
                        type="text"
                        required
                        value={formData.bankName}
                        onChange={(e) => setFormData({...formData, bankName: e.target.value})}
                        placeholder="Bank of America"
                        className="w-full bg-[#111] border border-[#1A1A1A] rounded-lg px-4 py-3 focus:outline-none focus:border-yellow-400 focus:shadow-[0_0_10px_rgba(255,215,0,0.3)] transition"
                      />
                    </div>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-4 rounded-lg transition shadow-lg shadow-yellow-400/20"
              >
                Complete Payment - $29.99/month
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-lg p-6 sticky top-8">
              <h2 className="text-xl font-bold mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-400">Premium Membership</span>
                  <span className="font-semibold">$29.99</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Processing Fee</span>
                  <span className="font-semibold">$0.00</span>
                </div>
                <div className="border-t border-white/10 pt-4 flex justify-between text-lg">
                  <span className="font-bold">Total</span>
                  <span className="font-bold text-yellow-400">$29.99/mo</span>
                </div>
              </div>

              <div className="bg-yellow-400/10 border border-yellow-400/30 rounded-lg p-4 mb-6">
                <h3 className="font-semibold mb-3">Premium Features Include:</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <span className="text-yellow-400">✓</span>
                    <span>Unlimited challenge participation</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-yellow-400">✓</span>
                    <span>Priority support</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-yellow-400">✓</span>
                    <span>Exclusive premium challenges</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-yellow-400">✓</span>
                    <span>Verified badge</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-yellow-400">✓</span>
                    <span>Advanced analytics</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-yellow-400">✓</span>
                    <span>Early access to features</span>
                  </li>
                </ul>
              </div>

              <p className="text-xs text-gray-500 text-center">
                By proceeding, you agree to our Terms of Service and Privacy Policy.
                You can cancel anytime.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
