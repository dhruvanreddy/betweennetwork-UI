import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Wallet, 
  History, 
  User as UserIcon, 
  Settings, 
  Send, 
  Plus, 
  Search, 
  Bell, 
  ChevronRight,
  CheckCircle2,
  XCircle,
  Clock,
  LogOut,
  CreditCard,
  ShieldCheck,
  Smartphone,
  Coffee,
  Tv,
  Briefcase,
  Home
} from 'lucide-react';
import { BANKS, TRANSACTIONS } from './constants';

const IconMap = {
  Tv,
  Briefcase,
  Coffee,
  Home,
  CreditCard
};

const Logo = ({ className = "w-12 h-12", color = "currentColor" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Hexagon */}
    <path d="M50 5 L89 27.5 V72.5 L50 95 L11 72.5 V27.5 L50 5Z" stroke={color} strokeWidth="2" />
    {/* Nodes at vertices */}
    <circle cx="50" cy="5" r="4" fill="white" stroke={color} strokeWidth="1.5" />
    <circle cx="89" cy="27.5" r="4" fill="white" stroke={color} strokeWidth="1.5" />
    <circle cx="89" cy="72.5" r="4" fill="white" stroke={color} strokeWidth="1.5" />
    <circle cx="50" cy="95" r="4" fill="white" stroke={color} strokeWidth="1.5" />
    <circle cx="11" cy="72.5" r="4" fill="white" stroke={color} strokeWidth="1.5" />
    <circle cx="11" cy="27.5" r="4" fill="white" stroke={color} strokeWidth="1.5" />
    {/* Center Circle */}
    <circle cx="50" cy="50" r="22" stroke={color} strokeWidth="2" />
    {/* Connections */}
    <line x1="50" y1="9" x2="50" y2="28" stroke={color} strokeWidth="1.5" />
    <line x1="85.5" y1="29.5" x2="69" y2="39" stroke={color} strokeWidth="1.5" />
    <line x1="85.5" y1="70.5" x2="69" y2="61" stroke={color} strokeWidth="1.5" />
    <line x1="50" y1="91" x2="50" y2="72" stroke={color} strokeWidth="1.5" />
    <line x1="14.5" y1="70.5" x2="31" y2="61" stroke={color} strokeWidth="1.5" />
    <line x1="14.5" y1="29.5" x2="31" y2="39" stroke={color} strokeWidth="1.5" />
    {/* Letter B */}
    <text x="50" y="62" textAnchor="middle" fill={color} fontSize="32" fontWeight="900" fontFamily="Inter, sans-serif">B</text>
  </svg>
);

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('opening');
  const [user, setUser] = useState({
    name: 'George',
    email: 'george@between.network',
    balance: 5001.86,
    currency: 'USD',
    avatar: 'https://picsum.photos/seed/george/200',
    accountNumber: '**** 3854'
  });
  const [selectedBank, setSelectedBank] = useState(null);
  const [lastTransaction, setLastTransaction] = useState(null);

  // Navigation handlers
  const navigate = (screen) => setCurrentScreen(screen);

  return (
    <div className="max-w-md mx-auto h-screen bg-dashboard-bg overflow-hidden relative shadow-2xl border-x border-dashboard-border flex flex-col text-dashboard-text-primary">
      <AnimatePresence mode="wait">
        {currentScreen === 'opening' && (
          <OpeningScreen key="opening" onNext={() => navigate('auth')} />
        )}
        {currentScreen === 'auth' && (
          <AuthScreen key="auth" onLogin={() => navigate('choose-bank')} />
        )}
        {currentScreen === 'choose-bank' && (
          <ChooseBankScreen 
            key="choose-bank" 
            onSelect={(bank) => {
              setSelectedBank(bank);
              navigate('dashboard');
            }} 
          />
        )}
        {currentScreen === 'dashboard' && (
          <DashboardScreen 
            key="dashboard" 
            user={user} 
            onNavigate={navigate} 
          />
        )}
        {currentScreen === 'send-money' && (
          <SendMoneyScreen 
            key="send-money" 
            user={user}
            onBack={() => navigate('dashboard')}
            onSuccess={(tx) => {
              setLastTransaction(tx);
              navigate('status');
            }}
          />
        )}
        {currentScreen === 'status' && (
          <StatusScreen 
            key="status" 
            transaction={lastTransaction} 
            onClose={() => navigate('dashboard')} 
          />
        )}
        {currentScreen === 'history' && (
          <HistoryScreen 
            key="history" 
            onBack={() => navigate('dashboard')} 
          />
        )}
        {currentScreen === 'profile' && (
          <ProfileScreen 
            key="profile" 
            user={user}
            onBack={() => navigate('dashboard')}
            onLogout={() => navigate('opening')}
          />
        )}
      </AnimatePresence>

      {/* Bottom Navigation for main screens */}
      {['dashboard', 'history', 'profile'].includes(currentScreen) && (
        <div className="bg-dashboard-sidebar border-t border-dashboard-border px-8 py-4 flex justify-between items-center z-50">
          <NavButton 
            active={currentScreen === 'dashboard'} 
            icon={Home} 
            onClick={() => navigate('dashboard')} 
          />
          <NavButton 
            active={currentScreen === 'history'} 
            icon={History} 
            onClick={() => navigate('history')} 
          />
          <NavButton 
            active={currentScreen === 'profile'} 
            icon={UserIcon} 
            onClick={() => navigate('profile')} 
          />
        </div>
      )}
    </div>
  );
}

// --- Sub-components ---

function NavButton({ active, icon: Icon, onClick }) {
  return (
    <button 
      onClick={onClick}
      className={`sidebar-icon ${active ? 'active' : ''}`}
    >
      <Icon size={24} />
    </button>
  );
}

const OpeningScreen = ({ onNext }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex-1 flex flex-col p-8 bg-dashboard-bg text-white"
    >
      <div className="flex-1 flex flex-col justify-center">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="w-20 h-20 bg-dashboard-card border border-dashboard-border rounded-3xl flex items-center justify-center mb-12 glow-accent">
            <Logo className="w-12 h-12" color="#00D1FF" />
          </div>
          <h1 className="text-7xl font-bold leading-[0.9] tracking-tighter mb-6 text-dashboard-text-primary">
            BETWEEN<br />NET<br />WORK.
          </h1>
          <div className="space-y-3 mt-8">
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 bg-dashboard-accent rounded-full flex items-center justify-center">
                <CheckCircle2 className="text-dashboard-bg" size={12} />
              </div>
              <span className="text-sm font-medium text-dashboard-text-secondary">Organized Layers</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 bg-dashboard-accent rounded-full flex items-center justify-center">
                <CheckCircle2 className="text-dashboard-bg" size={12} />
              </div>
              <span className="text-sm font-medium text-dashboard-text-secondary">Auto Layout</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 bg-dashboard-accent rounded-full flex items-center justify-center">
                <CheckCircle2 className="text-dashboard-bg" size={12} />
              </div>
              <span className="text-sm font-medium text-dashboard-text-secondary">Presentation Mockup</span>
            </div>
          </div>
        </motion.div>
      </div>
      
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onNext}
        className="w-full py-5 bg-dashboard-accent text-dashboard-bg rounded-3xl font-bold text-lg flex items-center justify-center gap-3 shadow-xl shadow-dashboard-accent/20"
      >
        Get Started <ArrowRight size={24} />
      </motion.button>
    </motion.div>
  );
}

const AuthScreen = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <motion.div 
      initial={{ x: 300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -300, opacity: 0 }}
      className="flex-1 flex flex-col p-8 bg-dashboard-bg"
    >
      <div className="mt-12 mb-12">
        <h2 className="text-4xl font-bold tracking-tight mb-2 text-dashboard-text-primary">
          {isLogin ? 'Welcome back' : 'Create account'}
        </h2>
        <p className="text-dashboard-text-secondary">
          {isLogin ? 'Sign in to continue to Betweennetwork' : 'Start your financial journey with us'}
        </p>
      </div>

      <div className="space-y-4 flex-1">
        {!isLogin && (
          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-dashboard-text-secondary">Full Name</label>
            <input 
              type="text" 
              placeholder="John Doe"
              className="w-full p-4 bg-dashboard-card text-white rounded-2xl border border-dashboard-border focus:ring-2 focus:ring-dashboard-accent transition-all placeholder:text-dashboard-text-secondary/30"
            />
          </div>
        )}
        <div className="space-y-1">
          <label className="text-xs font-semibold uppercase tracking-wider text-dashboard-text-secondary">Email Address</label>
          <input 
            type="email" 
            placeholder="name@example.com"
            className="w-full p-4 bg-dashboard-card text-white rounded-2xl border border-dashboard-border focus:ring-2 focus:ring-dashboard-accent transition-all placeholder:text-dashboard-text-secondary/30"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-semibold uppercase tracking-wider text-dashboard-text-secondary">Password</label>
          <input 
            type="password" 
            placeholder="••••••••"
            className="w-full p-4 bg-dashboard-card text-white rounded-2xl border border-dashboard-border focus:ring-2 focus:ring-dashboard-accent transition-all placeholder:text-dashboard-text-secondary/30"
          />
        </div>
      </div>

      <div className="space-y-4">
        <button 
          onClick={onLogin}
          className="w-full py-4 bg-dashboard-accent text-dashboard-bg rounded-2xl font-semibold shadow-lg shadow-dashboard-accent/10"
        >
          {isLogin ? 'Sign In' : 'Create Account'}
        </button>
        <button 
          onClick={() => setIsLogin(!isLogin)}
          className="w-full py-2 text-dashboard-text-secondary text-sm font-medium"
        >
          {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
        </button>
      </div>
    </motion.div>
  );
}

const ChooseBankScreen = ({ onSelect }) => {
  return (
    <motion.div 
      initial={{ y: 300, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 300, opacity: 0 }}
      className="flex-1 flex flex-col p-8 bg-dashboard-bg"
    >
      <div className="mt-8 mb-8">
        <h2 className="text-3xl font-bold tracking-tight mb-2 text-dashboard-text-primary">Choose Bank</h2>
        <p className="text-dashboard-text-secondary">Connect your bank account to start</p>
      </div>

      <div className="space-y-3 flex-1 overflow-y-auto hide-scrollbar">
        {BANKS.map((bank) => (
          <button
            key={bank.id}
            onClick={() => onSelect(bank)}
            className="w-full p-5 flex items-center gap-4 bg-dashboard-card border border-dashboard-border rounded-3xl hover:border-dashboard-accent/30 transition-colors group"
          >
            <div 
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-sm"
              style={{ backgroundColor: bank.color + '20' }}
            >
              {bank.logo}
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-semibold text-dashboard-text-primary">{bank.name}</h3>
              <p className="text-xs text-dashboard-text-secondary">Personal Account</p>
            </div>
            <ChevronRight size={20} className="text-dashboard-text-secondary group-hover:text-dashboard-accent transition-colors" />
          </button>
        ))}
      </div>
    </motion.div>
  );
}

const DashboardScreen = ({ user, onNavigate }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex-1 flex flex-col bg-dashboard-bg overflow-y-auto hide-scrollbar"
    >
      {/* Header */}
      <div className="px-8 pt-12 pb-6 flex justify-between items-center sticky top-0 bg-dashboard-bg/80 backdrop-blur-md z-10">
        <div className="flex items-center gap-3">
          <Logo className="w-8 h-8" color="#00D1FF" />
          <div>
            <p className="text-dashboard-text-secondary text-sm leading-none">Hey {user.name}!</p>
            <h2 className="text-xl font-bold leading-none mt-1 text-dashboard-text-primary">Betweennetwork</h2>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="p-2 bg-dashboard-card border border-dashboard-border rounded-full text-dashboard-text-secondary hover:text-dashboard-accent"><Search size={20} /></button>
          <button className="p-2 bg-dashboard-card border border-dashboard-border rounded-full text-dashboard-text-secondary relative hover:text-dashboard-accent">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-dashboard-pink rounded-full border-2 border-dashboard-bg"></span>
          </button>
        </div>
      </div>

      {/* Card Section */}
      <div className="px-8 mb-8">
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-dashboard-card border border-dashboard-border p-8 rounded-[40px] text-white relative overflow-hidden shadow-2xl"
        >
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-12">
              <div className="flex gap-2">
                <div className="w-8 h-8 bg-dashboard-accent/10 rounded-lg flex items-center justify-center">
                  <CreditCard size={16} className="text-dashboard-accent" />
                </div>
                <span className="text-sm font-medium text-dashboard-text-secondary">VISA</span>
              </div>
              <span className="text-sm font-mono text-dashboard-text-secondary">{user.accountNumber}</span>
            </div>
            <p className="text-xs text-dashboard-text-secondary mb-1">Due Date 30th Oct</p>
            <h3 className="text-4xl font-bold tracking-tight text-dashboard-text-primary">
              ${user.balance.toLocaleString()}
            </h3>
          </div>
          {/* Decorative elements */}
          <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-dashboard-accent/5 rounded-full blur-3xl"></div>
          <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none">
            <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0 100 C 20 0, 50 0, 100 100" stroke="#00D1FF" fill="transparent" strokeWidth="0.5" />
              <path d="M0 80 C 30 20, 60 20, 100 80" stroke="#00D1FF" fill="transparent" strokeWidth="0.5" />
            </svg>
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <div className="px-8 mb-8">
        <div className="grid grid-cols-4 gap-4">
          <QuickAction icon={Send} label="Send" onClick={() => onNavigate('send-money')} />
          <QuickAction icon={Plus} label="Top up" onClick={() => {}} />
          <QuickAction icon={Smartphone} label="Mobile" onClick={() => {}} />
          <QuickAction icon={ShieldCheck} label="Bills" onClick={() => {}} />
        </div>
      </div>

      {/* Bill Payments */}
      <div className="px-8 mb-8">
        <div className="flex justify-between items-end mb-4">
          <h3 className="text-lg font-bold text-dashboard-text-primary">Bill Payments</h3>
          <button className="text-xs font-semibold text-dashboard-accent">See all</button>
        </div>
        <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
          <BillCard icon={Tv} label="Electricity" amount={24.50} />
          <BillCard icon={Smartphone} label="Internet" amount={45.00} />
          <BillCard icon={ShieldCheck} label="Insurance" amount={120.00} />
        </div>
      </div>

      {/* Active Loans */}
      <div className="px-8 mb-12">
        <div className="flex justify-between items-end mb-4">
          <h3 className="text-lg font-bold text-dashboard-text-primary">Active Loans</h3>
          <button className="text-xs font-semibold text-dashboard-accent">See all</button>
        </div>
        <div className="space-y-4">
          <div className="p-5 bg-dashboard-card border border-dashboard-border rounded-3xl flex items-center gap-4">
            <div className="w-12 h-12 bg-dashboard-accent/10 rounded-2xl flex items-center justify-center shadow-sm">
              <Smartphone className="text-dashboard-accent" />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-sm text-dashboard-text-primary">iPhone 15 Pro</h4>
              <p className="text-xs text-dashboard-text-secondary">Next payment: Oct 12</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-dashboard-text-primary">$89/mo</p>
              <p className="text-[10px] text-dashboard-text-secondary">3 of 12</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function QuickAction({ icon: Icon, label, onClick }) {
  return (
    <button onClick={onClick} className="flex flex-col items-center gap-2 group">
      <div className="w-14 h-14 bg-dashboard-card border border-dashboard-border rounded-2xl flex items-center justify-center group-hover:bg-dashboard-accent group-hover:text-dashboard-bg transition-all duration-300">
        <Icon size={24} />
      </div>
      <span className="text-[10px] font-semibold uppercase tracking-wider text-dashboard-text-secondary">{label}</span>
    </button>
  );
}

function BillCard({ icon: Icon, label, amount }) {
  return (
    <div className="min-w-[120px] p-4 bg-dashboard-card border border-dashboard-border rounded-3xl flex flex-col gap-4">
      <div className="w-10 h-10 bg-dashboard-bg rounded-xl flex items-center justify-center shadow-sm">
        <Icon size={18} className="text-dashboard-text-secondary" />
      </div>
      <div>
        <p className="text-[10px] font-semibold text-dashboard-text-secondary uppercase tracking-tight">{label}</p>
        <p className="font-bold text-sm text-dashboard-text-primary">${amount.toFixed(2)}</p>
      </div>
    </div>
  );
}

const SendMoneyScreen = ({ user, onBack, onSuccess }) => {
  const [amount, setAmount] = useState('');
  const [recipient, setRecipient] = useState('');

  const handleSend = () => {
    if (!amount || !recipient) return;
    const tx = {
      id: Math.random().toString(36).substr(2, 9),
      type: 'send',
      amount: parseFloat(amount),
      currency: 'USD',
      status: 'completed',
      date: new Date().toISOString(),
      recipient,
      category: 'Transfer',
      icon: 'ArrowUpRight'
    };
    onSuccess(tx);
  };

  return (
    <motion.div 
      initial={{ x: 300 }}
      animate={{ x: 0 }}
      exit={{ x: 300 }}
      className="flex-1 flex flex-col bg-dashboard-bg p-8"
    >
      <div className="flex items-center gap-4 mb-12">
        <button onClick={onBack} className="p-2 bg-dashboard-card border border-dashboard-border rounded-full text-dashboard-text-secondary"><ArrowDownLeft className="rotate-45" size={20} /></button>
        <h2 className="text-2xl font-bold text-dashboard-text-primary">Send Money</h2>
      </div>

      <div className="flex-1 space-y-8">
        <div className="space-y-4">
          <label className="text-xs font-semibold uppercase tracking-widest text-dashboard-text-secondary">Recipient</label>
          <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
            {['Alice', 'Bob', 'Charlie', 'David'].map((name) => (
              <button 
                key={name}
                onClick={() => setRecipient(name)}
                className={`flex flex-col items-center gap-2 min-w-[70px] p-2 rounded-2xl transition-all border ${recipient === name ? 'bg-dashboard-accent/10 border-dashboard-accent' : 'bg-dashboard-card border-dashboard-border'}`}
              >
                <img src={`https://picsum.photos/seed/${name}/100`} className="w-10 h-10 rounded-full" alt="" />
                <span className="text-[10px] font-medium text-dashboard-text-primary">{name}</span>
              </button>
            ))}
          </div>
          <input 
            type="text" 
            placeholder="Or enter username/email"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            className="w-full p-4 bg-dashboard-card text-white rounded-2xl border border-dashboard-border focus:ring-2 focus:ring-dashboard-accent placeholder:text-dashboard-text-secondary/30"
          />
        </div>

        <div className="space-y-4">
          <label className="text-xs font-semibold uppercase tracking-widest text-dashboard-text-secondary">Amount</label>
          <div className="relative">
            <span className="absolute left-6 top-1/2 -translate-y-1/2 text-4xl font-bold text-dashboard-text-secondary/30">$</span>
            <input 
              type="number" 
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full p-8 pl-12 bg-dashboard-card text-white rounded-[32px] border border-dashboard-border text-5xl font-bold focus:ring-2 focus:ring-dashboard-accent text-center placeholder:text-dashboard-text-secondary/30"
            />
          </div>
        </div>
      </div>

      <button 
        onClick={handleSend}
        disabled={!amount || !recipient}
        className="w-full py-5 bg-dashboard-accent text-dashboard-bg rounded-3xl font-bold text-lg shadow-lg shadow-dashboard-accent/10 flex items-center justify-center gap-3"
      >
        Send Money <Send size={20} />
      </button>
    </motion.div>
  );
}

const StatusScreen = ({ transaction, onClose }) => {
  if (!transaction) return null;

  return (
    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="flex-1 flex flex-col items-center justify-center p-8 bg-dashboard-bg text-center"
    >
      <motion.div 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', damping: 12 }}
        className="w-24 h-24 bg-dashboard-accent rounded-full flex items-center justify-center mb-8 shadow-lg shadow-dashboard-accent/20"
      >
        <CheckCircle2 className="text-dashboard-bg" size={48} />
      </motion.div>
      
      <h2 className="text-3xl font-bold mb-2 text-dashboard-text-primary">Transfer Successful</h2>
      <p className="text-dashboard-text-secondary mb-12">Your money has been sent to {transaction.recipient}</p>

      <div className="w-full bg-dashboard-card border border-dashboard-border rounded-[32px] p-8 mb-12 space-y-4">
        <div className="flex justify-between text-sm">
          <span className="text-dashboard-text-secondary">Amount</span>
          <span className="font-bold text-dashboard-text-primary">${transaction.amount.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-dashboard-text-secondary">Transaction ID</span>
          <span className="font-mono text-xs text-dashboard-text-primary">{transaction.id}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-dashboard-text-secondary">Date</span>
          <span className="font-medium text-dashboard-text-primary">{new Date(transaction.date).toLocaleDateString()}</span>
        </div>
      </div>

      <button 
        onClick={onClose}
        className="w-full py-5 bg-dashboard-accent text-dashboard-bg rounded-3xl font-bold shadow-lg shadow-dashboard-accent/10"
      >
        Back to Home
      </button>
    </motion.div>
  );
}

const HistoryScreen = ({ onBack }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex-1 flex flex-col bg-dashboard-bg overflow-y-auto hide-scrollbar"
    >
      <div className="px-8 pt-12 pb-6 sticky top-0 bg-dashboard-bg/80 backdrop-blur-md z-10">
        <h2 className="text-3xl font-bold tracking-tight text-dashboard-text-primary">Transactions</h2>
        <div className="flex gap-2 mt-4">
          {['All', 'Income', 'Expense'].map((filter) => (
            <button key={filter} className={`px-4 py-2 rounded-full text-xs font-semibold ${filter === 'All' ? 'bg-dashboard-accent text-dashboard-bg' : 'bg-dashboard-card text-dashboard-text-secondary border border-dashboard-border'}`}>
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="px-8 space-y-6 pb-24">
        {TRANSACTIONS.map((tx) => {
          const Icon = IconMap[tx.icon] || ArrowUpRight;
          return (
            <div key={tx.id} className="flex items-center gap-4 group cursor-pointer">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all border ${tx.type === 'receive' ? 'bg-dashboard-accent/10 text-dashboard-accent border-dashboard-accent/20' : 'bg-dashboard-card text-dashboard-text-secondary border-dashboard-border'}`}>
                <Icon size={24} />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-dashboard-text-primary">{tx.recipient || tx.sender}</h4>
                <p className="text-xs text-dashboard-text-secondary">{tx.category} • {new Date(tx.date).toLocaleDateString()}</p>
              </div>
              <div className="text-right">
                <p className={`font-bold ${tx.type === 'receive' ? 'text-dashboard-accent' : 'text-dashboard-text-primary'}`}>
                  {tx.type === 'receive' ? '+' : '-'}${tx.amount.toFixed(2)}
                </p>
                <p className={`text-[10px] font-bold uppercase tracking-widest ${tx.status === 'completed' ? 'text-dashboard-accent' : 'text-dashboard-pink'}`}>
                  {tx.status}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

const ProfileScreen = ({ user, onBack, onLogout }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex-1 flex flex-col bg-dashboard-bg p-8"
    >
      <div className="flex justify-between items-center mb-12">
        <h2 className="text-3xl font-bold tracking-tight text-dashboard-text-primary">Profile</h2>
        <button onClick={onLogout} className="p-2 bg-dashboard-pink/10 text-dashboard-pink rounded-full">
          <LogOut size={20} />
        </button>
      </div>

      <div className="flex flex-col items-center mb-12">
        <div className="relative mb-4">
          <img src={user.avatar} className="w-24 h-24 rounded-[32px] shadow-2xl border border-dashboard-border" alt="" />
          <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-dashboard-accent rounded-full border-4 border-dashboard-bg flex items-center justify-center">
            <Plus size={16} className="text-dashboard-bg" />
          </div>
        </div>
        <h3 className="text-xl font-bold text-dashboard-text-primary">{user.name}</h3>
        <p className="text-dashboard-text-secondary text-sm">{user.email}</p>
      </div>

      <div className="space-y-4">
        <ProfileItem icon={Wallet} label="My Wallet" value="2 Accounts" />
        <ProfileItem icon={ShieldCheck} label="Security" value="Face ID Active" />
        <ProfileItem icon={Bell} label="Notifications" value="Enabled" />
        <ProfileItem icon={Settings} label="Preferences" />
      </div>

      <div className="mt-auto pt-8">
        <div className="bg-dashboard-card border border-dashboard-border p-6 rounded-[32px] flex items-center gap-4">
          <div className="w-12 h-12 bg-dashboard-accent/10 rounded-2xl flex items-center justify-center">
            <ShieldCheck className="text-dashboard-accent" />
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-sm text-dashboard-text-primary">Betweennetwork Premium</h4>
            <p className="text-xs text-dashboard-text-secondary">Unlock advanced analytics</p>
          </div>
          <ChevronRight size={20} className="text-dashboard-text-secondary" />
        </div>
      </div>
    </motion.div>
  );
}

function ProfileItem({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-4 p-4 hover:bg-dashboard-card rounded-2xl transition-colors cursor-pointer group border border-transparent hover:border-dashboard-border">
      <div className="w-12 h-12 bg-dashboard-card rounded-xl flex items-center justify-center group-hover:bg-dashboard-bg transition-colors border border-dashboard-border">
        <Icon size={20} className="text-dashboard-text-secondary" />
      </div>
      <div className="flex-1">
        <h4 className="font-semibold text-sm text-dashboard-text-primary">{label}</h4>
      </div>
      {value && <span className="text-xs font-medium text-dashboard-text-secondary">{value}</span>}
      <ChevronRight size={18} className="text-dashboard-text-secondary" />
    </div>
  );
}
