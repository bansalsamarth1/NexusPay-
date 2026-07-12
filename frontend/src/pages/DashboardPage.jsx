import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GlassCard } from '../components/ui/GlassCard';
import { NeonButton } from '../components/ui/NeonButton';
import { Wallet, TrendingUp, TrendingDown, PlusCircle, ArrowLeftRight, CreditCard } from 'lucide-react';
import api from '../api/axios';

export function DashboardPage() {
  const [accounts, setAccounts] = useState([]);
  const [balance, setBalance] = useState(null);
  const [currency, setCurrency] = useState('INR');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAccounts();
  }, []);

  const fetchAccounts = async () => {
    try {
      setLoading(true);
      const res = await api.get('/account/');
      const accs = res.data.accounts;
      setAccounts(accs);

      if (accs.length > 0) {
        // Store primary account ID
        localStorage.setItem('accountId', accs[0]._id);
        // Fetch balance for the first account
        const balRes = await api.get(`/account/${accs[0]._id}/balance`);
        setBalance(balRes.data.balance);
        setCurrency(balRes.data.currency);
      }
    } catch (err) {
      setError('Failed to fetch account data.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="w-10 h-10 border-2 border-neon-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // No account yet — show CTA
  if (accounts.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-center h-[60vh]"
      >
        <GlassCard className="p-10 max-w-lg text-center">
          <div className="w-20 h-20 rounded-2xl bg-neon-primary/10 border border-neon-primary/20 flex items-center justify-center mx-auto mb-6">
            <CreditCard className="w-10 h-10 text-neon-primary" />
          </div>
          <h2 className="font-display font-bold text-2xl text-white mb-3">No Account Yet</h2>
          <p className="text-text-secondary text-sm leading-relaxed mb-8">
            You haven't created a bank account yet. Create one to start sending and receiving money on XTech.
          </p>
          <Link to="/dashboard/create-account">
            <NeonButton className="px-8 py-3 text-base">
              <PlusCircle className="w-5 h-5" />
              Create Your Account
            </NeonButton>
          </Link>
        </GlassCard>
      </motion.div>
    );
  }

  // Has account — show dashboard
  return (
    <div className="space-y-8">
      {/* Balance Tiles */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {/* Total Balance */}
        <GlassCard className="p-6 rounded-2xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-neon-primary/10 border border-neon-primary/20 flex items-center justify-center">
              <Wallet className="w-5 h-5 text-neon-primary" />
            </div>
            <span className="font-body text-text-muted text-sm">Total Balance</span>
          </div>
          <div className="font-display font-bold text-4xl text-neon-primary">
            {currency === 'INR' ? '₹' : '$'}{balance?.toLocaleString('en-IN', { minimumFractionDigits: 2 }) || '0.00'}
          </div>
          <p className="text-text-muted text-xs mt-2 font-mono">{currency}</p>
        </GlassCard>

        {/* Account Status */}
        <GlassCard className="p-6 rounded-2xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-neon-teal/10 border border-neon-teal/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-neon-teal" />
            </div>
            <span className="font-body text-text-muted text-sm">Account Status</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-neon-primary animate-pulse"></span>
            <span className="font-display font-bold text-2xl text-neon-teal">{accounts[0].status}</span>
          </div>
          <p className="text-text-muted text-xs mt-2 font-mono truncate">ID: {accounts[0]._id}</p>
        </GlassCard>

        {/* Quick Actions */}
        <GlassCard className="p-6 rounded-2xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-warning/10 border border-warning/20 flex items-center justify-center">
              <ArrowLeftRight className="w-5 h-5 text-warning" />
            </div>
            <span className="font-body text-text-muted text-sm">Quick Actions</span>
          </div>
          <div className="flex flex-col gap-3">
            <Link to="/dashboard/transfer">
              <NeonButton className="w-full py-2.5 text-sm rounded-xl">
                <ArrowLeftRight className="w-4 h-4" />
                Transfer Money
              </NeonButton>
            </Link>
            <Link to="/dashboard/create-account">
              <NeonButton variant="ghost" className="w-full py-2.5 text-sm rounded-xl">
                <PlusCircle className="w-4 h-4" />
                New Account
              </NeonButton>
            </Link>
          </div>
        </GlassCard>
      </motion.div>

      {/* Transaction History (static for now) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        <h3 className="font-display font-bold text-xl text-white mb-5">Recent Transactions</h3>
        <GlassCard className="p-6 md:p-8 rounded-2xl">
          <div className="text-center py-12">
            <TrendingDown className="w-12 h-12 text-text-muted mx-auto mb-4 opacity-40" />
            <p className="text-text-muted text-sm">No transaction history yet.</p>
            <p className="text-text-muted text-xs mt-1">Your transactions will appear here after you make a transfer.</p>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}
