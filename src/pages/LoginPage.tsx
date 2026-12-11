import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, ShieldCheck, UserCheck } from 'lucide-react';
import { AuthLayout } from '../components/AuthLayout';
import { useApp } from '../context/AppContext';
import { UserProfileData } from '../types/waste';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { loginUser } = useApp();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserProfileData['role']>('Campus Coordinator');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError('Please enter a valid institutional or personal email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setError('');
    loginUser(email.trim(), role);
    navigate(role === 'Municipal Admin' ? '/admin' : '/dashboard');
  };

  const handleQuickDemo = (demoRole: UserProfileData['role']) => {
    if (demoRole === 'Municipal Admin') {
      loginUser('kavita.rao@citywaste.gov', 'Municipal Admin', 'Dr. Kavita Rao');
      navigate('/admin');
    } else {
      loginUser('aarav.mehta@greeninstitute.edu', 'Campus Coordinator', 'Aarav Mehta');
      navigate('/dashboard');
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to access your Smart Recycling Assistant workspace."
    >
      {/* Quick Demo Buttons for Judges & Officials */}
      <div className="mb-6 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2">
          Quick Evaluator Access
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => handleQuickDemo('Campus Coordinator')}
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-emerald-300 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 transition"
          >
            <UserCheck className="w-3.5 h-3.5" />
            Demo User Dashboard
          </button>
          <button
            type="button"
            onClick={() => handleQuickDemo('Municipal Admin')}
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-forest-900 text-xs font-semibold text-white hover:bg-forest-800 transition"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            Demo Admin View
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Email Address</label>
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@campus.edu"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Portal Role</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as UserProfileData['role'])}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="Student / Citizen">Student / Citizen</option>
            <option value="Campus Coordinator">Campus Coordinator</option>
            <option value="Municipal Admin">Municipal Admin</option>
          </select>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-sm font-medium text-slate-700">Password</label>
            <Link
              to="/forgot-password"
              className="text-xs font-semibold text-emerald-700 hover:text-emerald-800"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password (min 6 chars)"
              className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              aria-label="Toggle password visibility"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-sm transition"
        >
          Sign In to Platform
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        New to Smart Recycling Assistant?{' '}
        <Link to="/signup" className="font-semibold text-emerald-700 hover:text-emerald-800">
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
};
