import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { v4 as uuidv4 } from 'uuid';
import { GlassCard } from '../components/ui/GlassCard';
import { NeonButton } from '../components/ui/NeonButton';
import { ArrowLeftRight, CreditCard, DollarSign, AlertCircle, CheckCircle2 } from 'lucide-react';
import api from '../api/axios';

export function TransferPage() {
  const [fromAccount, setFromAccount] = useState('');
  const [toAccount, setToAccount] = useState('');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successData, setSuccessData] = useState(null);

  useEffect(() => {
    // Automatically load the user's primary account ID from local storage
    const savedAccountId = localStorage.getItem('accountId');
    if (savedAccountId) {
      setFromAccount(savedAccountId);
    } else {
      // Fallback: try to fetch from API
      fetchPrimaryAccount();
    }
  }, []);

  const fetchPrimaryAccount = async () => {
    try {
      const res = await api.get('/account/');
      if (res.data.accounts.length > 0) {
        setFromAccount(res.data.accounts[0]._id);
        localStorage.setItem('accountId', res.data.accounts[0]._id);
      }
    } catch (err) {
      console.error('Failed to fetch accounts:', err);
    }
  };

  const handleTransfer = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const idempotencyKey = uuidv4();
      
      const res = await api.post('/transaction/', {
        fromAccount,
        toAccount,
        amount: Number(amount),
        idempotencyKey
      });
      
      setSuccessData(res.data.transaction);
      
    } catch (err) {
      setError(err.response?.data?.message || 'Transfer failed. Please check details and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setToAccount('');
    setAmount('');
    setSuccessData(null);
    setError('');
  };

  return (
    <div className="max-w-2xl mx-auto pt-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-6"
      >
        <div className="mb-4">
          <h1 className="font-display font-bold text-3xl text-white">Transfer Funds</h1>
          <p className="text-text-secondary mt-2">Instantly send money to any XTech account securely.</p>
        </div>

        {error && (
          <div className="flex items-center gap-2 bg-danger/10 border border-danger/30 text-danger text-sm rounded-lg px-4 py-3">
            <AlertCircle className="w-4 h-4 shrink-0" />
            {error}
          </div>
        )}

        {successData ? (
          <GlassCard className="p-10 text-center flex flex-col items-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="w-20 h-20 rounded-full bg-neon-primary/20 flex items-center justify-center mb-6"
            >
              <CheckCircle2 className="w-10 h-10 text-neon-primary" />
            </motion.div>
            <h2 className="font-display font-bold text-2xl text-neon-primary mb-2">Transfer Successful</h2>
            <p className="text-text-secondary mb-8">
              You have successfully sent <span className="text-white font-bold font-mono">₹{successData.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span> to account <span className="font-mono text-white text-xs">{successData.toAccount}</span>.
            </p>
            <NeonButton onClick={handleReset} variant="ghost" className="px-8 border-neon-primary/30">
              Make Another Transfer
            </NeonButton>
          </GlassCard>
        ) : (
          <GlassCard className="p-8">
            <form onSubmit={handleTransfer} className="flex flex-col gap-6">
              
              {/* From Account */}
              <div>
                <label className="block text-text-muted text-xs font-medium mb-2 uppercase tracking-wider">From Account (Your Account)</label>
                <div className="relative">
                  <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                  <input
                    type="text"
                    value={fromAccount}
                    readOnly
                    placeholder="Loading your account ID..."
                    className="glass-input w-full pl-11 bg-white/5 text-text-muted cursor-not-allowed font-mono text-xs"
                  />
                </div>
              </div>

              {/* To Account */}
              <div>
                <label className="block text-text-muted text-xs font-medium mb-2 uppercase tracking-wider">To Account (Recipient ID)</label>
                <div className="relative">
                  <ArrowLeftRight className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neon-primary" />
                  <input
                    type="text"
                    value={toAccount}
                    onChange={(e) => setToAccount(e.target.value)}
                    placeholder="Paste recipient's account ID here"
                    required
                    className="glass-input w-full pl-11 font-mono text-xs text-white placeholder:text-text-muted/50"
                  />
                </div>
              </div>

              {/* Amount */}
              <div>
                <label className="block text-text-muted text-xs font-medium mb-2 uppercase tracking-wider">Amount</label>
                <div className="relative">
                  <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    min="1"
                    step="0.01"
                    required
                    className="glass-input w-full pl-11 text-lg font-mono font-bold"
                  />
                </div>
              </div>

              {/* Submit */}
              <NeonButton 
                type="submit" 
                className="w-full py-4 mt-4 text-base rounded-xl"
                disabled={loading || !fromAccount}
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-background-void border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  'Send Money Now'
                )}
              </NeonButton>
            </form>
          </GlassCard>
        )}
      </motion.div>
    </div>
  );
}
