import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from './ui/GlassCard';
import { Wallet, ArrowDownRight, ArrowUpRight } from 'lucide-react';

export function DashboardLedger() {
  const transactions = [
    { date: '2025-05-12', desc: 'Amazon AWS', category: 'Utilities', amount: -142.50, status: 'Completed', type: 'expense' },
    { date: '2025-05-10', desc: 'Salary Deposit', category: 'Income', amount: 4200.00, status: 'Completed', type: 'income' },
    { date: '2025-05-09', desc: 'Uber Rides', category: 'Transport', amount: -24.00, status: 'Completed', type: 'expense' },
    { date: '2025-05-08', desc: 'Whole Foods', category: 'Food', amount: -89.20, status: 'Pending', type: 'expense' },
    { date: '2025-05-05', desc: 'Client Payment', category: 'Transfer', amount: 850.00, status: 'Completed', type: 'income' },
    { date: '2025-05-02', desc: 'Netflix Subscription', category: 'Utilities', amount: -15.99, status: 'Completed', type: 'expense' },
  ];

  return (
    <section className="py-24 max-w-7xl mx-auto px-10">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-display font-extrabold text-[52px] text-white mb-10"
      >
        Your <span className="text-neon-primary drop-shadow-[0_0_15px_rgba(0,255,133,0.4)]">Ledger.</span>
      </motion.h2>

      <GlassCard className="p-8 md:p-10 rounded-[24px]">
        {/* Balance Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <GlassCard className="p-6 rounded-2xl flex flex-col bg-white/5 border-none shadow-none">
            <div className="flex items-center gap-3 mb-4">
              <Wallet className="w-5 h-5 text-neon-primary" />
              <span className="font-body text-text-muted text-sm">Total Balance</span>
            </div>
            <div className="font-display font-bold text-4xl text-neon-primary">$48,250.00</div>
          </GlassCard>

          <GlassCard className="p-6 rounded-2xl flex flex-col bg-white/5 border-none shadow-none">
            <div className="flex items-center gap-3 mb-4">
              <ArrowDownRight className="w-5 h-5 text-neon-teal" />
              <span className="font-body text-text-muted text-sm">Income (Month)</span>
            </div>
            <div className="font-display font-bold text-3xl text-neon-teal">+$12,400.00</div>
          </GlassCard>

          <GlassCard className="p-6 rounded-2xl flex flex-col bg-white/5 border-none shadow-none">
            <div className="flex items-center gap-3 mb-4">
              <ArrowUpRight className="w-5 h-5 text-danger" />
              <span className="font-body text-text-muted text-sm">Expenses (Month)</span>
            </div>
            <div className="font-display font-bold text-3xl text-danger">-$3,820.00</div>
          </GlassCard>
        </div>

        {/* Transactions Table */}
        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="border-b border-neon-primary/10 text-text-muted font-body font-medium text-xs uppercase tracking-widest">
                <th className="pb-4 font-medium">Date</th>
                <th className="pb-4 font-medium">Description</th>
                <th className="pb-4 font-medium">Category</th>
                <th className="pb-4 font-medium text-right">Amount</th>
                <th className="pb-4 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx, idx) => (
                <tr key={idx} className="border-b border-white/[0.04] hover:bg-neon-primary/[0.04] transition-colors group">
                  <td className="py-4 border-l-2 border-transparent group-hover:border-neon-primary pl-2 font-mono text-[13px] text-text-muted">{tx.date}</td>
                  <td className="py-4 font-body font-medium text-[14px] text-white">{tx.desc}</td>
                  <td className="py-4">
                    <span className="px-3 py-1 rounded-full text-[11px] bg-white/10 text-text-secondary">{tx.category}</span>
                  </td>
                  <td className={`py-4 font-mono font-semibold text-[15px] text-right ${tx.type === 'income' ? 'text-neon-primary' : 'text-danger'}`}>
                    {tx.amount > 0 ? '+' : ''}{tx.amount.toFixed(2)}
                  </td>
                  <td className="py-4 text-right pr-2">
                    <span className={`px-3 py-1 rounded-full text-[11px] border ${tx.status === 'Completed' ? 'bg-neon-primary/10 border-neon-primary/30 text-neon-primary' : 'bg-warning/10 border-warning/30 text-warning'}`}>
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </section>
  );
}
