import { useState } from 'react';
import { FileText, Briefcase, MessageSquare, TrendingUp, CheckCircle, Clock, XCircle, Search, Filter } from 'lucide-react';
import ResumeBuilder from './ResumeBuilder';
import JobSearch from './JobSearch';
import ApplicationTracker from './ApplicationTracker';
import MessagesPanel from './MessagesPanel';

interface JobSeekerDashboardProps {
  user: {
    name: string;
    email: string;
  };
}

export default function JobSeekerDashboard({ user }: JobSeekerDashboardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'resume' | 'jobs' | 'applications' | 'messages'>('overview');

  // Mock data
  const stats = [
    { label: 'Applications', value: 12, icon: Briefcase, color: 'blue', trend: '+3 this week' },
    { label: 'Profile Views', value: 47, icon: TrendingUp, color: 'green', trend: '+12 this week' },
    { label: 'Messages', value: 8, icon: MessageSquare, color: 'purple', trend: '3 unread' },
    { label: 'Resume Status', value: '85%', icon: FileText, color: 'orange', trend: 'Complete' }
  ];

  const recentApplications = [
    { id: 1, company: 'TechCorp Inc', position: 'Senior Frontend Developer', status: 'interview', appliedDate: '2024-12-20', salary: '$120K - $150K' },
    { id: 2, company: 'StartupXYZ', position: 'React Developer', status: 'under_review', appliedDate: '2024-12-22', salary: '$100K - $130K' },
    { id: 3, company: 'MegaSoft', position: 'Full Stack Engineer', status: 'rejected', appliedDate: '2024-12-15', salary: '$110K - $140K' },
    { id: 4, company: 'InnovateLabs', position: 'UI/UX Developer', status: 'accepted', appliedDate: '2024-12-18', salary: '$115K - $145K' }
  ];

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      interview: { label: 'Interview Scheduled', color: 'bg-blue-100 text-blue-700', icon: Clock },
      under_review: { label: 'Under Review', color: 'bg-yellow-100 text-yellow-700', icon: Clock },
      accepted: { label: 'Accepted', color: 'bg-green-100 text-green-700', icon: CheckCircle },
      rejected: { label: 'Rejected', color: 'bg-red-100 text-red-700', icon: XCircle }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig];
    const Icon = config.icon;
    
    return (
      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs ${config.color}`}>
        <Icon className="w-3 h-3" />
        {config.label}
      </span>
    );
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: TrendingUp },
    { id: 'resume', label: 'Resume Builder', icon: FileText },
    { id: 'jobs', label: 'Job Search', icon: Search },
    { id: 'applications', label: 'My Applications', icon: Briefcase },
    { id: 'messages', label: 'Messages', icon: MessageSquare }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
        <h1 className="text-3xl mb-2">Welcome back, {user.name}! 👋</h1>
        <p className="text-blue-100">Here's what's happening with your job search today</p>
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
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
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

          {/* Recent Applications */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl">Recent Applications</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Company</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Position</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Salary</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Applied Date</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {recentApplications.map((app) => (
                    <tr key={app.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div>{app.company}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm">{app.position}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-600">{app.salary}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-600">{app.appliedDate}</div>
                      </td>
                      <td className="px-6 py-4">
                        {getStatusBadge(app.status)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'resume' && <ResumeBuilder />}
      {activeTab === 'jobs' && <JobSearch />}
      {activeTab === 'applications' && <ApplicationTracker />}
      {activeTab === 'messages' && <MessagesPanel userType="jobseeker" />}
    </div>
  );
}
