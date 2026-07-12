import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { NeonButton } from '../components/ui/NeonButton';
import { UserPlus, Mail, Lock, User, AlertCircle } from 'lucide-react';

export function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await register(name, email, password);
      navigate('/dashboard');
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-[72px] pb-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md"
      >
        <div className="glass-card p-8 md:p-10">
          {/* Header */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-neon-primary/10 border border-neon-primary/20 flex items-center justify-center mb-5">
              <UserPlus className="w-7 h-7 text-neon-primary" />
            </div>
            <h1 className="font-display font-bold text-3xl text-white">Create Account</h1>
            <p className="text-text-muted text-sm mt-2">Join XTech and start banking</p>
          </div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 bg-danger/10 border border-danger/30 text-danger text-sm rounded-lg px-4 py-3 mb-6"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </motion.div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Name */}
            <div>
              <label className="block text-text-muted text-xs font-medium mb-2 uppercase tracking-wider">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Samarth Bansal"
                  required
                  className="glass-input w-full pl-11"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-text-muted text-xs font-medium mb-2 uppercase tracking-wider">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="glass-input w-full pl-11"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-text-muted text-xs font-medium mb-2 uppercase tracking-wider">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min 6 characters"
                  required
                  minLength={6}
                  className="glass-input w-full pl-11"
                />
              </div>
            </div>

            {/* Submit */}
            <NeonButton 
              type="submit" 
              className="w-full py-3.5 mt-2 text-base rounded-xl"
              disabled={loading}
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-background-void border-t-transparent rounded-full animate-spin"></div>
              ) : (
                'Create Account'
              )}
            </NeonButton>
          </form>

          {/* Footer Link */}
          <p className="text-center text-text-muted text-sm mt-8">
            Already have an account?{' '}
            <Link to="/login" className="text-neon-primary hover:text-neon-lime transition-colors font-medium">
              Login
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
