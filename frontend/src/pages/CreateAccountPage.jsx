import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GlassCard } from '../components/ui/GlassCard';
import { NeonButton } from '../components/ui/NeonButton';
import { Landmark, ShieldCheck, AlertCircle, CheckCircle2 } from 'lucide-react';
import api from '../api/axios';

export function CreateAccountPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleCreateAccount = async () => {
    setLoading(true);
    setError('');
    
    try {
      // API call to create account
      const res = await api.post('/account/');
      
      // Save the returned account ID locally
      if (res.data && res.data.account) {
        localStorage.setItem('accountId', res.data.account._id);
      }
      
      setSuccess(true);
      
      // Auto redirect to dashboard after 2 seconds
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);

    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto pt-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-6"
      >
        <div className="mb-4">
          <h1 className="font-display font-bold text-3xl text-white">Open New Account</h1>
          <p className="text-text-secondary mt-2">Start your journey with XTech Banking.</p>
        </div>

        {error && (
          <div className="flex items-center gap-2 bg-danger/10 border border-danger/30 text-danger text-sm rounded-lg px-4 py-3">
            <AlertCircle className="w-4 h-4 shrink-0" />
            {error}
          </div>
        )}

        {success ? (
          <GlassCard className="p-10 text-center flex flex-col items-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="w-20 h-20 rounded-full bg-neon-primary/20 flex items-center justify-center mb-6"
            >
              <CheckCircle2 className="w-10 h-10 text-neon-primary" />
            </motion.div>
            <h2 className="font-display font-bold text-2xl text-neon-primary mb-2">Account Created!</h2>
            <p className="text-text-secondary">Your new banking account is ready to use.</p>
            <p className="text-text-muted text-sm mt-6">Redirecting to your dashboard...</p>
          </GlassCard>
        ) : (
          <GlassCard className="p-8">
            <div className="flex items-start gap-5 mb-8 pb-8 border-b border-white/5">
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                <Landmark className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-white mb-1">Standard Checking Account</h3>
                <p className="text-text-muted text-sm leading-relaxed">
                  A high-yield digital ledger account with zero maintenance fees. Supports instant peer-to-peer transfers.
                </p>
              </div>
            </div>

            <ul className="space-y-4 mb-10">
              {[
                'Zero minimum balance requirement',
                'Real-time transaction tracking',
                'Instant peer-to-peer transfers',
                'Military-grade ledger encryption'
              ].map((feature, idx) => (
                <li key={idx} className="flex items-center gap-3 text-sm text-text-secondary font-medium">
                  <ShieldCheck className="w-5 h-5 text-neon-teal shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>

            <NeonButton 
              className="w-full py-4 text-base rounded-xl"
              onClick={handleCreateAccount}
              disabled={loading}
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-background-void border-t-transparent rounded-full animate-spin"></div>
              ) : (
                'Open Account Now'
              )}
            </NeonButton>
          </GlassCard>
        )}
      </motion.div>
    </div>
  );
}
