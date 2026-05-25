import Header from '../components/Header';
import { paymentMethods, user } from '../data/mock';
import { Plus, CreditCard, Smartphone, ChevronRight, ArrowUpRight, ArrowDownLeft } from 'lucide-react';

const transactions = [
  { id: 'tx1', label: 'Scooter Pro Ride', amount: -6.25, time: 'Today, 10:55 AM' },
  { id: 'tx2', label: 'Wallet Top-up', amount: 25.0, time: 'Today, 9:00 AM' },
  { id: 'tx3', label: 'City Bike Ride', amount: -6.0, time: 'Yesterday, 6:40 PM' },
  { id: 'tx4', label: 'Moped X Ride', amount: -10.5, time: 'May 23, 2:45 PM' },
  { id: 'tx5', label: 'Wallet Top-up', amount: 50.0, time: 'May 22, 8:00 AM' },
];

export default function Wallet() {
  return (
    <div className="flex-1 flex flex-col bg-dark">
      <Header title="Wallet" />

      {/* Balance card */}
      <div className="px-4 py-4">
        <div className="bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/20 rounded-2xl p-5">
          <p className="text-muted-dark text-xs mb-1">Available Balance</p>
          <p className="text-accent text-3xl font-bold mb-3">$52.25</p>
          <div className="flex items-center gap-2 text-muted-dark text-[10px]">
            <span className="px-2 py-0.5 bg-accent/20 rounded text-accent text-[10px] font-medium">
              {user.membership.toUpperCase()}
            </span>
            <span>Member since 2024</span>
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="px-4 flex gap-3 mb-5">
        <button className="flex-1 py-3 bg-accent text-dark font-semibold rounded-xl text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-transform">
          <Plus size={16} />
          Top Up
        </button>
        <button className="flex-1 py-3 bg-surface text-white font-semibold rounded-xl text-sm border border-surface-light/40 flex items-center justify-center gap-2 active:scale-[0.98] transition-transform">
          <ArrowUpRight size={16} />
          Send
        </button>
      </div>

      {/* Payment methods */}
      <div className="px-4 mb-5">
        <h3 className="text-white font-semibold text-sm mb-3">Payment Methods</h3>
        <div className="space-y-2">
          {paymentMethods.map((pm) => (
            <div
              key={pm.id}
              className="flex items-center gap-3 p-3 bg-surface rounded-xl border border-surface-light/40"
            >
              <div className="w-10 h-10 bg-dark-light rounded-lg flex items-center justify-center">
                {pm.type === 'card' ? (
                  <CreditCard size={18} className="text-accent" />
                ) : (
                  <Smartphone size={18} className="text-accent" />
                )}
              </div>
              <div className="flex-1">
                <p className="text-white text-sm font-medium">{pm.label}</p>
                {pm.last4 && <p className="text-muted-dark text-xs">•••• {pm.last4}</p>}
              </div>
              {pm.isDefault && (
                <span className="text-[10px] text-accent font-medium bg-accent/10 px-2 py-0.5 rounded">
                  Default
                </span>
              )}
              <ChevronRight size={16} className="text-muted-dark" />
            </div>
          ))}
          <button className="w-full flex items-center gap-3 p-3 bg-surface/50 rounded-xl border border-dashed border-surface-light/60">
            <div className="w-10 h-10 bg-dark-light rounded-lg flex items-center justify-center">
              <Plus size={18} className="text-muted-dark" />
            </div>
            <span className="text-muted-dark text-sm">Add Payment Method</span>
          </button>
        </div>
      </div>

      {/* Transactions */}
      <div className="px-4 mb-20">
        <h3 className="text-white font-semibold text-sm mb-3">Recent Transactions</h3>
        <div className="space-y-2">
          {transactions.map((tx) => (
            <div key={tx.id} className="flex items-center gap-3 p-3 bg-surface rounded-xl">
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  tx.amount > 0 ? 'bg-accent/20' : 'bg-surface-light'
                }`}
              >
                {tx.amount > 0 ? (
                  <ArrowDownLeft size={14} className="text-accent" />
                ) : (
                  <ArrowUpRight size={14} className="text-muted" />
                )}
              </div>
              <div className="flex-1">
                <p className="text-white text-sm">{tx.label}</p>
                <p className="text-muted-dark text-[10px]">{tx.time}</p>
              </div>
              <span
                className={`text-sm font-semibold ${
                  tx.amount > 0 ? 'text-accent' : 'text-white'
                }`}
              >
                {tx.amount > 0 ? '+' : ''}${Math.abs(tx.amount).toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
