import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiUpload, FiX } from 'react-icons/fi';
import { useState } from 'react';

export default function SubmitEntry() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const removeFile = () => {
    setUploadedFile(null);
    setPreviewUrl('');
  };

  const handleSubmit = () => {
    if (title && description && uploadedFile) {
      setShowSuccess(true);
      setTimeout(() => {
        navigate(`/dashboard/challenge/${id}`);
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition"
        >
          <FiArrowLeft />
          Back
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2">Submit Your Entry</h1>
          <p className="text-gray-400">Upload your best work for the Macro Photography Challenge</p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl p-8 space-y-6"
        >
          {/* Title */}
          <div>
            <label className="block text-sm font-medium mb-2">Entry Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Give your entry a catchy title"
              className="w-full bg-[#111] border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-yellow-400 focus:shadow-[0_0_15px_rgba(255,215,77,0.3)] transition"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium mb-2">Description *</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your work, the story behind it, techniques used..."
              rows={5}
              className="w-full bg-[#111] border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-yellow-400 focus:shadow-[0_0_15px_rgba(255,215,77,0.3)] transition resize-none"
            />
          </div>

          {/* File Upload */}
          <div>
            <label className="block text-sm font-medium mb-2">Upload Your Work *</label>
            
            {!uploadedFile ? (
              <label className="block border-2 border-dashed border-white/10 rounded-xl p-12 text-center hover:border-yellow-400 hover:bg-white/5 transition cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <FiUpload className="text-5xl mx-auto mb-4 text-gray-400" />
                <div className="text-lg mb-2">Click to upload or drag and drop</div>
                <div className="text-sm text-gray-400">PNG, JPG, GIF up to 10MB</div>
              </label>
            ) : (
              <div className="relative border border-white/10 rounded-xl overflow-hidden">
                <img 
                  src={previewUrl} 
                  alt="Preview" 
                  className="w-full h-96 object-cover"
                />
                <button
                  onClick={removeFile}
                  className="absolute top-4 right-4 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition"
                >
                  <FiX />
                </button>
                <div className="absolute bottom-0 left-0 right-0 bg-black/80 p-4">
                  <div className="text-sm">{uploadedFile.name}</div>
                  <div className="text-xs text-gray-400">{(uploadedFile.size / 1024 / 1024).toFixed(2)} MB</div>
                </div>
              </div>
            )}
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm font-medium mb-2">Tags (Optional)</label>
            <input
              type="text"
              placeholder="macro, nature, photography (comma separated)"
              className="w-full bg-[#111] border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-yellow-400 transition"
            />
          </div>

          {/* Rules Acknowledgment */}
          <div className="bg-yellow-400/10 border border-yellow-400/30 rounded-lg p-4">
            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" className="mt-1" required />
              <div className="text-sm">
                <div className="font-medium mb-1">I confirm that:</div>
                <ul className="text-gray-400 space-y-1">
                  <li>• This is my original work</li>
                  <li>• It meets all challenge requirements</li>
                  <li>• I have the rights to submit this content</li>
                </ul>
              </div>
            </label>
          </div>

          {/* Submit Buttons */}
          <div className="flex gap-4 pt-4">
            <button
              onClick={() => navigate(-1)}
              className="flex-1 px-6 py-3 border border-white/10 rounded-lg hover:bg-white/5 transition"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={!title || !description || !uploadedFile}
              className="flex-1 px-6 py-3 bg-yellow-400 text-black rounded-lg hover:bg-yellow-500 transition disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
            >
              Submit Entry
            </button>
          </div>
        </motion.div>

        {/* Guidelines */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl p-6"
        >
          <h3 className="font-semibold mb-4">Submission Guidelines</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>• Image resolution: Minimum 1920x1080px</li>
            <li>• Accepted formats: JPG, PNG, GIF</li>
            <li>• Maximum file size: 10MB</li>
            <li>• No watermarks or logos allowed</li>
            <li>• Must be submitted before the deadline</li>
          </ul>
        </motion.div>
      </div>

      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#0B0B0B] border border-[#1A1A1A] rounded-xl p-8 max-w-md text-center"
          >
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-2">Entry Submitted!</h3>
            <p className="text-gray-400">Your entry has been successfully submitted. Redirecting to challenge page...</p>
          </motion.div>
        </div>
      )}
    </div>
  );
}
