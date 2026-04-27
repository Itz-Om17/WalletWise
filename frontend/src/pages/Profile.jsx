import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Map, ArrowLeft, Key, User, CheckCircle, Loader2 } from 'lucide-react';
import { updatePassword } from '../api';
import { motion } from 'framer-motion';

export default function Profile() {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const userEmail = localStorage.getItem('walletwise_email') || 'User';

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      await updatePassword(password);
      setSuccess("Your password has been successfully updated!");
      setPassword('');
      setConfirmPassword('');
    } catch (err) {
      setError(err.message || "Failed to update password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <nav className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-brand-dark font-extrabold text-xl tracking-tight">
            <Map size={24} className="text-brand-light" /> WalletWise
          </div>
          <button 
            onClick={() => navigate('/planner')}
            className="flex items-center gap-2 text-slate-500 hover:text-slate-800 font-semibold transition-colors text-sm"
          >
            <ArrowLeft size={16} /> Back to Planner
          </button>
        </div>
      </nav>

      <div className="flex-1 p-4 md:p-8 flex justify-center items-center">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-white border border-slate-200 p-8 rounded-3xl shadow-lg"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-full flex justify-center items-center shadow-sm">
               <User size={28} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Profile Manager</h2>
              <p className="text-sm font-medium text-slate-500">{userEmail}</p>
            </div>
          </div>

          <div className="border-t border-slate-100 mb-6 w-full"></div>
          
          <h3 className="text-sm font-bold uppercase text-slate-400 mb-4 flex items-center gap-2">
            <Key size={16} /> Change Password
          </h3>

          {error && <div className="mb-4 text-xs font-bold text-rose-600 bg-rose-50 p-3 rounded-xl border border-rose-100">{error}</div>}
          {success && <div className="mb-4 text-xs font-bold text-emerald-600 bg-emerald-50 p-3 rounded-xl border border-emerald-100 flex items-center gap-2"><CheckCircle size={14}/> {success}</div>}

          <form onSubmit={handleUpdate} className="flex flex-col gap-4">
            <input 
              type="password" 
              placeholder="New password" 
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-light focus:bg-white transition-all shadow-sm font-medium"
            />
            <input 
              type="password" 
              placeholder="Confirm new password" 
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-light focus:bg-white transition-all shadow-sm font-medium"
            />

            <button 
              type="submit" 
              disabled={loading || !password || !confirmPassword}
              className="w-full mt-2 bg-brand-dark hover:bg-brand-light text-white font-bold py-3.5 rounded-xl shadow-lg transition-all flex justify-center items-center gap-2 disabled:opacity-50"
            >
              {loading ? <Loader2 size={18} className="animate-spin" /> : "Update Password"}
            </button>
          </form>

        </motion.div>
      </div>
    </div>
  );
}
