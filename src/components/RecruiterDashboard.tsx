import { useState } from 'react';
import { Users, Briefcase, MessageSquare, TrendingUp, UserCheck, Clock, Eye, Filter } from 'lucide-react';
import CandidateList from './CandidateList';
import JobPostings from './JobPostings';
import MessagesPanel from './MessagesPanel';

interface RecruiterDashboardProps {
  user: {
    name: string;
    email: string;
  };
}

export default function RecruiterDashboard({ user }: RecruiterDashboardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'candidates' | 'jobs' | 'messages'>('overview');

  // Mock data
  const stats = [
    { label: 'Total Candidates', value: 156, icon: Users, color: 'blue', trend: '+23 this week' },
    { label: 'Active Jobs', value: 8, icon: Briefcase, color: 'green', trend: '3 closing soon' },
    { label: 'Interviews Scheduled', value: 12, icon: Clock, color: 'purple', trend: '5 this week' },
    { label: 'Profile Views', value: 342, icon: Eye, color: 'orange', trend: '+45 this week' }
  ];

  const recentCandidates = [
    {
      id: 1,
      name: 'Sarah Johnson',
      position: 'Senior Frontend Developer',
      experience: '7 years',
      skills: ['React', 'TypeScript', 'Node.js'],
      status: 'interview',
      matchScore: 95,
      appliedDate: '2024-12-28'
    },
    {
      id: 2,
      name: 'Michael Chen',
      position: 'Full Stack Engineer',
      experience: '5 years',
      skills: ['React', 'Python', 'AWS'],
      status: 'under_review',
      matchScore: 88,
      appliedDate: '2024-12-27'
    },
    {
      id: 3,
      name: 'Emily Davis',
      position: 'UI/UX Developer',
      experience: '4 years',
      skills: ['React', 'Figma', 'CSS'],
      status: 'shortlisted',
      matchScore: 92,
      appliedDate: '2024-12-26'
    },
    {
      id: 4,
      name: 'David Wilson',
      position: 'Backend Developer',
      experience: '6 years',
      skills: ['Node.js', 'MongoDB', 'Docker'],
      status: 'new',
      matchScore: 85,
      appliedDate: '2024-12-28'
    }
  ];

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      new: { label: 'New', color: 'bg-blue-100 text-blue-700' },
      under_review: { label: 'Under Review', color: 'bg-yellow-100 text-yellow-700' },
      shortlisted: { label: 'Shortlisted', color: 'bg-green-100 text-green-700' },
      interview: { label: 'Interview', color: 'bg-purple-100 text-purple-700' },
      rejected: { label: 'Rejected', color: 'bg-red-100 text-red-700' }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig];
    
    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs ${config.color}`}>
        {config.label}
      </span>
    );
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: TrendingUp },
    { id: 'candidates', label: 'Candidates', icon: Users },
    { id: 'jobs', label: 'Job Postings', icon: Briefcase },
    { id: 'messages', label: 'Messages', icon: MessageSquare }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-2xl p-8 text-white">
        <h1 className="text-3xl mb-2">Welcome back, {user.name}! 👋</h1>
        <p className="text-green-100">Manage your recruitment pipeline and connect with top talent</p>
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
                    ? 'bg-gradient-to-r from-green-600 to-teal-600 text-white shadow-md'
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

          {/* Recent Candidates */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-xl">Recent Candidates</h2>
              <button className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition">
                <Filter className="w-4 h-4" />
                Filter
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Candidate</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Position</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Skills</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Match Score</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {recentCandidates.map((candidate) => (
                    <tr key={candidate.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white">
                            {candidate.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <div>{candidate.name}</div>
                            <div className="text-xs text-gray-500">{candidate.experience} experience</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm">{candidate.position}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-1">
                          {candidate.skills.slice(0, 3).map((skill, idx) => (
                            <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-gradient-to-r from-green-500 to-teal-500 h-2 rounded-full"
                              style={{ width: `${candidate.matchScore}%` }}
                            />
                          </div>
                          <span className="text-sm">{candidate.matchScore}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {getStatusBadge(candidate.status)}
                      </td>
                      <td className="px-6 py-4">
                        <button className="px-3 py-1 text-sm text-blue-600 hover:bg-blue-50 rounded transition">
                          View Profile
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'candidates' && <CandidateList />}
      {activeTab === 'jobs' && <JobPostings />}
      {activeTab === 'messages' && <MessagesPanel userType="recruiter" />}
    </div>
  );
}
