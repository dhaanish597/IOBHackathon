import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield,
  Users,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Activity,
  Smartphone,
  FileText,
  TrendingUp,
  BarChart3,
  PieChart,
} from 'lucide-react';

interface DashboardStats {
  totalUsers: number;
  highRiskUsers: number;
  fraudAlerts: number;
  avgRiskScore: number;
  multipleAccountsSameDevice: number;
}

interface UserRow {
  id: string;
  user: string;
  riskScore: number;
  status: 'approved' | 'review' | 'fraud';
  device: string;
}

// Demo data for hackathon presentation
const DEMO_USERS: UserRow[] = [
  { id: '1', user: 'Rajesh Kumar', riskScore: 24, status: 'fraud', device: 'a7f2...' },
  { id: '2', user: 'Priya Sharma', riskScore: 89, status: 'approved', device: 'b3e1...' },
  { id: '3', user: 'Amit Patel', riskScore: 52, status: 'review', device: 'c9d4...' },
  { id: '4', user: 'Sneha Reddy', riskScore: 91, status: 'approved', device: 'd2a8...' },
  { id: '5', user: 'Vikram Malhotra', riskScore: 38, status: 'fraud', device: 'a7f2...' },
  { id: '6', user: 'Kavita Singh', riskScore: 76, status: 'approved', device: 'e5c1...' },
  { id: '7', user: 'Rahul Verma', riskScore: 45, status: 'review', device: 'f8b2...' },
];

const DEMO_STATS: DashboardStats = {
  totalUsers: 847,
  highRiskUsers: 23,
  fraudAlerts: 12,
  avgRiskScore: 67,
  multipleAccountsSameDevice: 8,
};

// Fraud vs genuine distribution (for chart)
const fraudVsGenuine = { fraud: 12, genuine: 812 };

// Risk distribution
const riskDistribution = [
  { label: 'Low (75-100)', value: 620, color: 'bg-emerald-500' },
  { label: 'Medium (50-74)', value: 194, color: 'bg-amber-500' },
  { label: 'High (0-49)', value: 33, color: 'bg-red-500' },
];

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>(DEMO_STATS);
  const [users, setUsers] = useState<UserRow[]>(DEMO_USERS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading - in real app would fetch from API/Supabase
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <Activity className="w-12 h-12 text-blue-600 animate-pulse mx-auto mb-4" />
          <p className="text-slate-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const statusBadge = (status: UserRow['status']) => {
    const config = {
      approved: { bg: 'bg-emerald-100', text: 'text-emerald-700', label: 'Approved' },
      review: { bg: 'bg-amber-100', text: 'text-amber-700', label: 'Review' },
      fraud: { bg: 'bg-red-100', text: 'text-red-700', label: 'Fraud Alert' },
    };
    const c = config[status];
    return (
      <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${c.bg} ${c.text}`}>
        {c.label}
      </span>
    );
  };

  const riskBadge = (score: number) => {
    if (score >= 75) return 'bg-emerald-500';
    if (score >= 50) return 'bg-amber-500';
    return 'bg-red-500';
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-slate-800">SecureAI KYC</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/kyc" className="text-slate-600 hover:text-blue-600 font-medium text-sm">
              Start KYC
            </Link>
            <Link to="/" className="text-slate-600 hover:text-blue-600 font-medium text-sm">
              Home
            </Link>
          </div>
        </div>
      </nav>

      <header className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-8 px-6 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <Shield className="w-10 h-10" />
            <h1 className="font-display text-3xl font-bold">Admin Dashboard</h1>
          </div>
          <p className="text-blue-100">Identity Threat Detection & Risk Monitoring</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <div className="bg-white rounded-2xl shadow-card border border-slate-200/60 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 mb-1">Total Users Onboarded</p>
                <p className="text-3xl font-bold text-slate-900">{stats.totalUsers}</p>
              </div>
              <Users className="w-12 h-12 text-blue-500 opacity-80" />
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-card border border-slate-200/60 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 mb-1">High-Risk Users</p>
                <p className="text-3xl font-bold text-red-600">{stats.highRiskUsers}</p>
              </div>
              <AlertTriangle className="w-12 h-12 text-red-500 opacity-80" />
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-card border border-slate-200/60 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 mb-1">Fraud Alerts</p>
                <p className="text-3xl font-bold text-red-600">{stats.fraudAlerts}</p>
              </div>
              <XCircle className="w-12 h-12 text-red-500 opacity-80" />
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-card border border-slate-200/60 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 mb-1">Avg Risk Score</p>
                <p className="text-3xl font-bold text-slate-900">{stats.avgRiskScore}/100</p>
              </div>
              <TrendingUp className="w-12 h-12 text-blue-500 opacity-80" />
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-card border border-slate-200/60 p-6 col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 mb-1">Same Device (Multiple)</p>
                <p className="text-3xl font-bold text-amber-600">{stats.multipleAccountsSameDevice}</p>
              </div>
              <Smartphone className="w-12 h-12 text-amber-500 opacity-80" />
            </div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-card border border-slate-200/60 p-6">
            <div className="flex items-center gap-3 mb-6">
              <PieChart className="w-6 h-6 text-blue-600" />
              <h2 className="font-display text-lg font-semibold text-slate-800">
                Fraud vs Genuine Users
              </h2>
            </div>
            <div className="flex gap-6 items-center">
              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-3">
                  <div
                    className="h-10 rounded-lg bg-red-500 flex items-center justify-end pr-3 min-w-[60px]"
                    style={{ width: `${(fraudVsGenuine.fraud / (fraudVsGenuine.fraud + fraudVsGenuine.genuine)) * 100}%` }}
                  >
                    <span className="text-white font-bold text-sm">{fraudVsGenuine.fraud}</span>
                  </div>
                  <span className="text-sm font-medium text-slate-600 w-14">Fraud</span>
                </div>
                <div className="flex items-center gap-3">
                  <div
                    className="h-10 rounded-lg bg-emerald-500 flex items-center justify-end pr-3 min-w-[100px]"
                    style={{ width: `${(fraudVsGenuine.genuine / (fraudVsGenuine.fraud + fraudVsGenuine.genuine)) * 100}%` }}
                  >
                    <span className="text-white font-bold text-sm">{fraudVsGenuine.genuine}</span>
                  </div>
                  <span className="text-sm font-medium text-slate-600 w-14">Genuine</span>
                </div>
              </div>
              <div className="w-28 space-y-3 text-right">
                <div className="flex items-center justify-end gap-2">
                  <span className="text-sm text-slate-600">Fraud</span>
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                </div>
                <div className="flex items-center justify-end gap-2">
                  <span className="text-sm text-slate-600">Genuine</span>
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-card border border-slate-200/60 p-6">
            <div className="flex items-center gap-3 mb-6">
              <BarChart3 className="w-6 h-6 text-blue-600" />
              <h2 className="font-display text-lg font-semibold text-slate-800">
                Risk Distribution
              </h2>
            </div>
            <div className="space-y-4">
              {riskDistribution.map((r) => {
                const total = riskDistribution.reduce((s, x) => s + x.value, 0);
                const pct = (r.value / total) * 100;
                return (
                  <div key={r.label}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-600">{r.label}</span>
                      <span className="font-medium text-slate-800">{r.value}</span>
                    </div>
                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${r.color}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-2xl shadow-card border border-slate-200/60 overflow-hidden">
          <div className="p-6 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <FileText className="w-6 h-6 text-blue-600" />
              <h2 className="font-display text-lg font-semibold text-slate-800">
                Recent KYC Sessions
              </h2>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Risk Score
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Device
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50/50 transition">
                    <td className="px-6 py-4 whitespace-nowrap font-medium text-slate-900">
                      {u.user}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${riskBadge(u.riskScore)}`}
                            style={{ width: `${u.riskScore}%` }}
                          />
                        </div>
                        <span className="font-semibold text-slate-800">{u.riskScore}/100</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">{statusBadge(u.status)}</td>
                    <td className="px-6 py-4 whitespace-nowrap font-mono text-sm text-slate-600">
                      {u.device}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                        Review
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/kyc"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition shadow-lg shadow-blue-500/25"
          >
            <CheckCircle className="w-5 h-5" /> Start New KYC
          </Link>
        </div>
      </main>
    </div>
  );
}
