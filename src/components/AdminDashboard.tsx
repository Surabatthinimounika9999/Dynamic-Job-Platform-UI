import { useState } from 'react';
import { Users, Briefcase, Activity, Settings, Database, Shield, TrendingUp, AlertTriangle } from 'lucide-react';
import UserManagement from './UserManagement';
import SystemHealth from './SystemHealth';
import PlatformAnalytics from './PlatformAnalytics';

interface AdminDashboardProps {
  user: {
    name: string;
    email: string;
  };
}

export default function AdminDashboard({ user }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'analytics' | 'system' | 'settings'>('overview');

  // Mock data
  const stats = [
    { label: 'Total Users', value: '2,547', icon: Users, color: 'blue', trend: '+12% this month', change: 'up' },
    { label: 'Active Jobs', value: '342', icon: Briefcase, color: 'green', trend: '+8% this month', change: 'up' },
    { label: 'System Health', value: '99.2%', icon: Activity, color: 'purple', trend: 'Excellent', change: 'stable' },
    { label: 'API Calls Today', value: '45.2K', icon: Database, color: 'orange', trend: '+15% vs yesterday', change: 'up' }
  ];

  const recentActivity = [
    { id: 1, type: 'user', action: 'New user registration', user: 'john.doe@example.com', time: '2 minutes ago', status: 'success' },
    { id: 2, type: 'job', action: 'Job posting created', user: 'TechCorp Inc', time: '15 minutes ago', status: 'success' },
    { id: 3, type: 'system', action: 'Database backup completed', user: 'System', time: '1 hour ago', status: 'success' },
    { id: 4, type: 'security', action: 'Failed login attempt', user: 'unknown@suspicious.com', time: '2 hours ago', status: 'warning' },
    { id: 5, type: 'user', action: 'User account deleted', user: 'old.user@example.com', time: '3 hours ago', status: 'info' }
  ];

  const systemMetrics = [
    { label: 'Server Uptime', value: '99.99%', status: 'healthy' },
    { label: 'API Response Time', value: '45ms', status: 'healthy' },
    { label: 'Database Queries/sec', value: '1.2K', status: 'healthy' },
    { label: 'Active Sessions', value: '234', status: 'healthy' },
    { label: 'Error Rate', value: '0.02%', status: 'healthy' },
    { label: 'Cache Hit Rate', value: '95.5%', status: 'healthy' }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: TrendingUp },
    { id: 'users', label: 'User Management', icon: Users },
    { id: 'analytics', label: 'Analytics', icon: Activity },
    { id: 'system', label: 'System Health', icon: Database },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'user': return Users;
      case 'job': return Briefcase;
      case 'system': return Database;
      case 'security': return Shield;
      default: return Activity;
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      success: { color: 'bg-green-100 text-green-700' },
      warning: { color: 'bg-yellow-100 text-yellow-700' },
      info: { color: 'bg-blue-100 text-blue-700' },
      error: { color: 'bg-red-100 text-red-700' }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.info;
    
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${config.color}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-white">
        <div className="flex items-center gap-3 mb-2">
          <Shield className="w-8 h-8" />
          <h1 className="text-3xl">Admin Dashboard</h1>
        </div>
        <p className="text-purple-100">Monitor and manage the entire JobMagica platform</p>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-2">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content Area */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                      <p className="text-3xl mb-2">{stat.value}</p>
                      <p className="text-xs text-gray-500">{stat.trend}</p>
                    </div>
                    <div className={`p-3 rounded-lg bg-${stat.color}-100`}>
                      <Icon className={`w-6 h-6 text-${stat.color}-600`} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* System Metrics */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl mb-6">System Metrics</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {systemMetrics.map((metric, index) => (
                <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl mb-2">{metric.value}</div>
                  <div className="text-xs text-gray-600 mb-2">{metric.label}</div>
                  <div className="w-2 h-2 bg-green-500 rounded-full mx-auto"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl">Recent Activity</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {recentActivity.map((activity) => {
                const Icon = getActivityIcon(activity.type);
                return (
                  <div key={activity.id} className="p-6 hover:bg-gray-50 transition">
                    <div className="flex items-start gap-4">
                      <div className="p-2 bg-gray-100 rounded-lg">
                        <Icon className="w-5 h-5 text-gray-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="mb-1">{activity.action}</p>
                            <p className="text-sm text-gray-600">{activity.user}</p>
                          </div>
                          {getStatusBadge(activity.status)}
                        </div>
                        <p className="text-xs text-gray-500 mt-2">{activity.time}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'users' && <UserManagement />}
      {activeTab === 'analytics' && <PlatformAnalytics />}
      {activeTab === 'system' && <SystemHealth />}
      {activeTab === 'settings' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <h2 className="text-xl mb-6">Platform Settings</h2>
          <div className="space-y-6">
            <div className="p-4 border border-gray-200 rounded-lg">
              <h3 className="mb-2">Email Notifications</h3>
              <p className="text-sm text-gray-600 mb-4">Configure email notification settings</p>
              <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition">
                Configure
              </button>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg">
              <h3 className="mb-2">API Configuration</h3>
              <p className="text-sm text-gray-600 mb-4">Manage API keys and rate limits</p>
              <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition">
                Configure
              </button>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg">
              <h3 className="mb-2">Security Settings</h3>
              <p className="text-sm text-gray-600 mb-4">Configure security and authentication</p>
              <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition">
                Configure
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
