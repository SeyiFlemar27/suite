import { motion } from 'framer-motion';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiCheck } from 'react-icons/fi';

export default function CreateChallenge() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isPublic, setIsPublic] = useState(true);
  const [hasTimeLimit, setHasTimeLimit] = useState(false);
  const [openForSponsorship, setOpenForSponsorship] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    eventType: '',
    scoringSystem: '',
    timeLimit: '',
    prizeType: '',
    prizeDescription: '',
    entryFee: '',
    locationFormat: '',
    startDate: '',
    endDate: '',
    submissionDeadline: '',
    promoLinks: '',
    rules: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Show success message
    setShowSuccess(true);
    
    // Navigate to the created challenge after 2 seconds
    setTimeout(() => {
      navigate('/dashboard/challenge/new-challenge');
    }, 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const nextStep = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const calculateJackpot = () => {
    const entryFee = parseFloat(formData.entryFee) || 0;
    const estimatedParticipants = 50; // You can make this dynamic
    return (entryFee * estimatedParticipants * 0.8).toFixed(2);
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-[#0B0B0B] border border-green-500/30 rounded-xl p-12 text-center max-w-md"
        >
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <FiCheck className="w-10 h-10 text-green-500" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Challenge Created Successfully!</h2>
          <p className="text-gray-400 mb-6">Redirecting you to your challenge page...</p>
          <div className="w-16 h-1 bg-green-500 mx-auto rounded-full animate-pulse"></div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-white pb-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Create New Challenge</h1>
          <p className="text-gray-400 mb-6">Design your challenge and inspire creativity</p>
          
          {/* Public/Private Toggle */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setIsPublic(true)}
              className={`px-6 py-2 rounded-lg border transition ${
                isPublic
                  ? 'bg-yellow-400/10 border-yellow-400 text-yellow-400'
                  : 'border-[#1A1A1A] text-gray-400 hover:border-gray-600'
              }`}
            >
              <span className="flex items-center gap-2">
                Public Challenge
                {isPublic && <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setIsPublic(false)}
              className={`px-6 py-2 rounded-lg border transition ${
                !isPublic
                  ? 'bg-yellow-400/10 border-yellow-400 text-yellow-400'
                  : 'border-[#1A1A1A] text-gray-400 hover:border-gray-600'
              }`}
            >
              <span className="flex items-center gap-2">
                Private / Exclusive
                {!isPublic && <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>}
              </span>
            </button>
          </div>
        </div>

        {/* Progress Stepper */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition ${
                    currentStep >= step
                      ? 'border-yellow-400 bg-yellow-400/10 text-yellow-400'
                      : 'border-[#1A1A1A] text-gray-600'
                  }`}
                >
                  {currentStep > step ? <FiCheck /> : step}
                </div>
                {step < 4 && (
                  <div
                    className={`flex-1 h-1 mx-2 transition ${
                      currentStep > step ? 'bg-yellow-400' : 'bg-[#1A1A1A]'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-gray-400">
            <span>Details</span>
            <span>Format</span>
            <span>Prizes</span>
            <span>Schedule</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Step 1: Challenge Details */}
          {currentStep === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl p-8 space-y-6"
            >
              <h2 className="text-xl font-semibold">Challenge Details</h2>
              
              <div>
                <label className="block text-sm text-gray-400 mb-2">Challenge Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className="w-full bg-[#111] border border-[#1A1A1A] rounded-lg px-4 py-3 focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 focus:outline-none transition"
                  placeholder="e.g., Macro Photography Challenge"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">Category *</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full bg-[#111] border border-[#1A1A1A] rounded-lg px-4 py-3 focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 focus:outline-none transition"
                  required
                >
                  <option value="">Select a category</option>
                  <option value="photography">Photography</option>
                  <option value="art">Art & Design</option>
                  <option value="programming">Programming</option>
                  <option value="writing">Creative Writing</option>
                  <option value="video">Video Production</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  className="w-full bg-[#111] border border-[#1A1A1A] rounded-lg px-4 py-3 focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 focus:outline-none transition"
                  rows={5}
                  placeholder="Describe what participants need to do..."
                  required
                />
              </div>
            </motion.div>
          )}

          {/* Step 2: Competition Format */}
          {currentStep === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl p-8 space-y-6"
            >
              <h2 className="text-xl font-semibold">Competition Format</h2>
              
              <div>
                <label className="block text-sm text-gray-400 mb-2">Event Type *</label>
                <select
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                  className="w-full bg-[#111] border border-[#1A1A1A] rounded-lg px-4 py-3 focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 focus:outline-none transition"
                  required
                >
                  <option value="">Select event type</option>
                  <option value="single">Single Submission</option>
                  <option value="tournament">Tournament Style</option>
                  <option value="ongoing">Ongoing Competition</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">Scoring System *</label>
                <select
                  name="scoringSystem"
                  value={formData.scoringSystem}
                  onChange={handleChange}
                  className="w-full bg-[#111] border border-[#1A1A1A] rounded-lg px-4 py-3 focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 focus:outline-none transition"
                  required
                >
                  <option value="">Select scoring system</option>
                  <option value="judges">Judge Panel</option>
                  <option value="community">Community Voting</option>
                  <option value="hybrid">Hybrid (Judges + Community)</option>
                  <option value="metrics">Performance Metrics</option>
                </select>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="timeLimit"
                  checked={hasTimeLimit}
                  onChange={(e) => setHasTimeLimit(e.target.checked)}
                  className="w-4 h-4 rounded border-[#1A1A1A] bg-[#111] text-yellow-400 focus:ring-yellow-400"
                />
                <label htmlFor="timeLimit" className="text-gray-300">Add time limit per submission</label>
              </div>

              {hasTimeLimit && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                >
                  <label className="block text-sm text-gray-400 mb-2">Time Limit (minutes)</label>
                  <input
                    type="number"
                    name="timeLimit"
                    value={formData.timeLimit}
                    onChange={handleChange}
                    className="w-full bg-[#111] border border-[#1A1A1A] rounded-lg px-4 py-3 focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 focus:outline-none transition"
                    placeholder="e.g., 60"
                  />
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Step 3: Prizes & Logistics */}
          {currentStep === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl p-8 space-y-6">
                <h2 className="text-xl font-semibold">Prizes & Logistics</h2>
                
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Prize Type *</label>
                  <select
                    name="prizeType"
                    value={formData.prizeType}
                    onChange={handleChange}
                    className="w-full bg-[#111] border border-[#1A1A1A] rounded-lg px-4 py-3 focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 focus:outline-none transition"
                    required
                  >
                    <option value="">Select prize type</option>
                    <option value="cash">Cash Prize</option>
                    <option value="product">Product/Service</option>
                    <option value="recognition">Recognition Only</option>
                    <option value="mixed">Mixed Rewards</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Prize Description *</label>
                  <textarea
                    name="prizeDescription"
                    value={formData.prizeDescription}
                    onChange={handleChange}
                    className="w-full bg-[#111] border border-[#1A1A1A] rounded-lg px-4 py-3 focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 focus:outline-none transition"
                    rows={3}
                    placeholder="Describe the prize(s)..."
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Entry Fee ($)</label>
                    <input
                      type="number"
                      name="entryFee"
                      value={formData.entryFee}
                      onChange={handleChange}
                      className="w-full bg-[#111] border border-[#1A1A1A] rounded-lg px-4 py-3 focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 focus:outline-none transition"
                      placeholder="0.00"
                      step="0.01"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Location Format *</label>
                    <select
                      name="locationFormat"
                      value={formData.locationFormat}
                      onChange={handleChange}
                      className="w-full bg-[#111] border border-[#1A1A1A] rounded-lg px-4 py-3 focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 focus:outline-none transition"
                      required
                    >
                      <option value="">Select format</option>
                      <option value="online">Online</option>
                      <option value="hybrid">Hybrid</option>
                      <option value="in-person">In-Person</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Projected Jackpot */}
              {formData.entryFee && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-gradient-to-br from-yellow-400/10 to-orange-400/10 border border-yellow-400/30 rounded-xl p-8"
                >
                  <div className="text-center">
                    <p className="text-sm text-gray-400 mb-2">Projected Jackpot</p>
                    <p className="text-4xl font-bold text-yellow-400">${calculateJackpot()}</p>
                    <p className="text-xs text-gray-500 mt-2">Based on estimated 50 participants</p>
                  </div>
                </motion.div>
              )}

              {/* Sponsorship */}
              <div className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl p-8">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold">Open for Sponsorship</h3>
                    <p className="text-sm text-gray-400">Allow brands to sponsor this challenge</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpenForSponsorship(!openForSponsorship)}
                    className={`w-14 h-7 rounded-full transition ${
                      openForSponsorship ? 'bg-yellow-400' : 'bg-gray-700'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 bg-white rounded-full transition-transform ${
                        openForSponsorship ? 'translate-x-8' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
                {openForSponsorship && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="pt-4 border-t border-[#1A1A1A]"
                  >
                    <p className="text-sm text-green-400">✓ Your challenge is now open for sponsorship opportunities</p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}

          {/* Step 4: Scheduling & Rules */}
          {currentStep === 4 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl p-8 space-y-6"
            >
              <h2 className="text-xl font-semibold">Scheduling & Rules</h2>
              
              <div className="grid gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Start Date *</label>
                  <input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleChange}
                    className="w-full bg-[#111] border border-[#1A1A1A] rounded-lg px-4 py-3 focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 focus:outline-none transition"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">End Date *</label>
                  <input
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleChange}
                    className="w-full bg-[#111] border border-[#1A1A1A] rounded-lg px-4 py-3 focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 focus:outline-none transition"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Submission Deadline *</label>
                  <input
                    type="date"
                    name="submissionDeadline"
                    value={formData.submissionDeadline}
                    onChange={handleChange}
                    className="w-full bg-[#111] border border-[#1A1A1A] rounded-lg px-4 py-3 focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 focus:outline-none transition"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">Promotional Links (Optional)</label>
                <input
                  type="url"
                  name="promoLinks"
                  value={formData.promoLinks}
                  onChange={handleChange}
                  className="w-full bg-[#111] border border-[#1A1A1A] rounded-lg px-4 py-3 focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 focus:outline-none transition"
                  placeholder="https://..."
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">Rules & Guidelines *</label>
                <textarea
                  name="rules"
                  value={formData.rules}
                  onChange={handleChange}
                  className="w-full bg-[#111] border border-[#1A1A1A] rounded-lg px-4 py-3 focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 focus:outline-none transition"
                  rows={8}
                  placeholder="List all rules and guidelines for participants..."
                  required
                />
              </div>
            </motion.div>
          )}

          {/* Navigation Buttons */}
          <div className="sticky bottom-0 bg-black/90 backdrop-blur-lg border-t border-[#1A1A1A] p-6 -mx-6 flex gap-4">
            {currentStep > 1 && (
              <button
                type="button"
                onClick={prevStep}
                className="flex-1 border border-[#1A1A1A] rounded-lg py-3 hover:bg-white/5 transition"
              >
                ← Back
              </button>
            )}
            
            {currentStep < 4 ? (
              <button
                type="button"
                onClick={nextStep}
                className="flex-1 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-semibold rounded-lg py-3 hover:shadow-lg hover:shadow-yellow-400/50 transition"
              >
                Next Step →
              </button>
            ) : (
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-semibold rounded-lg py-3 hover:shadow-lg hover:shadow-yellow-400/50 transition"
              >
                Launch Challenge 🚀
              </button>
            )}
          </div>
        </form>
      </motion.div>
    </div>
  );
}
