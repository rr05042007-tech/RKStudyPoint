import React, { useState } from 'react';
import { X, GraduationCap, Mail, Lock, User, ShieldCheck, AlertCircle, CheckCircle2 } from 'lucide-react';
import { loginUser, registerUser } from '../services/api';

export default function AuthModal({ isOpen, onClose, onAuthSuccess }) {
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    password: '',
    role: 'contributor',
  });
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const resetMessages = () => {
    setErrorMsg('');
    setSuccessMsg('');
  };

  const toggleMode = () => {
    setIsRegisterMode((prev) => !prev);
    resetMessages();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    resetMessages();
    setLoading(true);

    try {
      if (isRegisterMode) {
        await registerUser(formData);
        setIsRegisterMode(false);
        setFormData((prev) => ({ ...prev, password: '' }));
        setSuccessMsg('Account ban gaya hai! Ab apne email aur password se login karein.');
      } else {
        const data = await loginUser({
          email: formData.email,
          password: formData.password,
        });

        localStorage.setItem('rk_token', data.token);
        localStorage.setItem('rk_user', JSON.stringify(data.user));

        if (onAuthSuccess) onAuthSuccess(data.user, data.token);
        onClose();
      }
    } catch (err) {
      setErrorMsg(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl border border-slate-100">
        {/* Top Header */}
        <div className="flex items-start justify-between gap-3 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="bg-indigo-600 text-white p-2 rounded-xl">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                {isRegisterMode ? 'Create Contributor Account' : 'RKStudypoint Login'}
              </h2>
              <p className="text-xs text-slate-500">
                {isRegisterMode
                  ? 'Notes, PYQs aur Video Lectures upload karne ke liye register karein'
                  : 'Apne account mein login karein'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Alerts */}
        {errorMsg && (
          <div className="flex items-center gap-2 text-xs font-medium bg-rose-50 text-rose-700 border border-rose-200 px-3 py-2.5 rounded-xl mb-4">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="flex items-center gap-2 text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-2.5 rounded-xl mb-4">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5 text-sm">
          {isRegisterMode && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Rohit Kumar"
                  value={formData.full_name}
                  onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-300 focus:border-indigo-500 focus:outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                placeholder="you@rkstudypoint.in"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-300 focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                minLength={6}
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-300 focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          {isRegisterMode && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Role</label>
              <div className="relative">
                <ShieldCheck className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-300 bg-white focus:border-indigo-500 focus:outline-none"
                >
                  <option value="contributor">Contributor (Upload Notes & PYQs)</option>
                  <option value="teacher">Teacher (Verified Educator)</option>
                </select>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-bold py-2.5 rounded-xl shadow-xs cursor-pointer transition mt-2"
          >
            {loading
              ? 'Please wait...'
              : isRegisterMode
              ? 'Create Account'
              : 'Login to RKStudypoint'}
          </button>
        </form>

        {/* Footer Switch */}
        <p className="text-xs text-center text-slate-500 mt-5">
          {isRegisterMode ? 'Pehle se account hai?' : 'Naya account banana hai?'}{' '}
          <button
            type="button"
            onClick={toggleMode}
            className="text-indigo-600 font-bold hover:underline cursor-pointer"
          >
            {isRegisterMode ? 'Login karein' : 'Register karein'}
          </button>
        </p>
      </div>
    </div>
  );
}
