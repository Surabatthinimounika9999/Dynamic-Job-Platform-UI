import { useState } from 'react';
import { Clock, CheckCircle, XCircle, Calendar, MessageSquare, FileText, TrendingUp } from 'lucide-react';

export default function ApplicationTracker() {
  const [filter, setFilter] = useState<'all' | 'pending' | 'interview' | 'accepted' | 'rejected'>('all');

  const applications = [
    {
      id: 1,
      company: 'TechCorp Inc',
      position: 'Senior Frontend Developer',
      appliedDate: '2024-12-20',
      status: 'interview',
      stage: 'Technical Interview',
      nextStep: 'Interview scheduled for Jan 5, 2025',
      salary: '$120K - $150K',
      location: 'San Francisco, CA',
      timeline: [
        { date: '2024-12-20', event: 'Application Submitted', completed: true },
        { date: '2024-12-22', event: 'Resume Reviewed', completed: true },
        { date: '2024-12-26', event: 'Phone Screening', completed: true },
        { date: '2025-01-05', event: 'Technical Interview', completed: false },
        { date: 'TBD', event: 'Final Decision', completed: false }
      ]
    },
    {
      id: 2,
      company: 'StartupXYZ',
      position: 'React Developer',
      appliedDate: '2024-12-22',
      status: 'pending',
      stage: 'Under Review',
      nextStep: 'Waiting for response',
      salary: '$100K - $130K',
      location: 'New York, NY',
      timeline: [
        { date: '2024-12-22', event: 'Application Submitted', completed: true },
        { date: 'TBD', event: 'Resume Review', completed: false },
        { date: 'TBD', event: 'Interview', completed: false },
        { date: 'TBD', event: 'Final Decision', completed: false }
      ]
    },
    {
      id: 3,
      company: 'MegaSoft',
      position: 'Full Stack Engineer',
      appliedDate: '2024-12-15',
      status: 'rejected',
      stage: 'Application Closed',
      nextStep: 'Position filled',
      salary: '$110K - $140K',
      location: 'Seattle, WA',
      timeline: [
        { date: '2024-12-15', event: 'Application Submitted', completed: true },
        { date: '2024-12-17', event: 'Resume Reviewed', completed: true },
        { date: '2024-12-20', event: 'Application Rejected', completed: true }
      ]
    },
    {
      id: 4,
      company: 'InnovateLabs',
      position: 'UI/UX Developer',
      appliedDate: '2024-12-18',
      status: 'accepted',
      stage: 'Offer Extended',
      nextStep: 'Offer letter sent - Respond by Jan 10',
      salary: '$115K - $145K',
      location: 'Austin, TX',
      timeline: [
        { date: '2024-12-18', event: 'Application Submitted', completed: true },
        { date: '2024-12-19', event: 'Resume Reviewed', completed: true },
        { date: '2024-12-23', event: 'Interview Completed', completed: true },
        { date: '2024-12-27', event: 'Offer Extended', completed: true }
      ]
    }
  ];

  const getStatusConfig = (status: string) => {
    const configs = {
      pending: { icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-100', label: 'Under Review' },
      interview: { icon: Calendar, color: 'text-blue-600', bg: 'bg-blue-100', label: 'Interview Stage' },
      accepted: { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-100', label: 'Offer Received' },
      rejected: { icon: XCircle, color: 'text-red-600', bg: 'bg-red-100', label: 'Not Selected' }
    };
    return configs[status as keyof typeof configs];
  };

  const filteredApplications = filter === 'all' 
    ? applications 
    : applications.filter(app => app.status === filter);

  const statusCounts = {
    all: applications.length,
    pending: applications.filter(a => a.status === 'pending').length,
    interview: applications.filter(a => a.status === 'interview').length,
    accepted: applications.filter(a => a.status === 'accepted').length,
    rejected: applications.filter(a => a.status === 'rejected').length
  };

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
        <h2 className="text-2xl mb-2">Application Tracker</h2>
        <p className="text-blue-100">Track your job applications and interview progress</p>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-2">
        <div className="flex flex-wrap gap-2">
          {Object.entries(statusCounts).map(([status, count]) => (
            <button
              key={status}
              onClick={() => setFilter(status as any)}
              className={`px-4 py-2 rounded-lg transition-all ${
                filter === status
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                  : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
              }`}
            >
              <span className="capitalize">{status}</span>
              <span className="ml-2 px-2 py-0.5 bg-white/20 rounded-full text-xs">
                {count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Applications List */}
      <div className="space-y-4">
        {filteredApplications.map((app) => {
          const statusConfig = getStatusConfig(app.status);
          const Icon = statusConfig.icon;

          return (
            <div key={app.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              {/* Header */}
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-lg mb-1">{app.position}</h3>
                    <p className="text-gray-600 mb-2">{app.company}</p>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500">
                      <span>{app.location}</span>
                      <span>•</span>
                      <span>{app.salary}</span>
                      <span>•</span>
                      <span>Applied {app.appliedDate}</span>
                    </div>
                  </div>
                  <div className={`flex items-center gap-2 px-4 py-2 ${statusConfig.bg} rounded-lg`}>
                    <Icon className={`w-5 h-5 ${statusConfig.color}`} />
                    <span className={`${statusConfig.color}`}>
                      {statusConfig.label}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2 p-4 bg-blue-50 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm mb-1">Current Stage: {app.stage}</p>
                    <p className="text-sm text-gray-600">{app.nextStep}</p>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div className="p-6">
                <h4 className="text-sm mb-4">Application Timeline</h4>
                <div className="space-y-4">
                  {app.timeline.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-4">
                      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                        step.completed 
                          ? 'bg-green-100 text-green-600' 
                          : 'bg-gray-100 text-gray-400'
                      }`}>
                        {step.completed ? (
                          <CheckCircle className="w-5 h-5" />
                        ) : (
                          <Clock className="w-5 h-5" />
                        )}
                      </div>
                      <div className="flex-1 pb-4 border-l-2 border-gray-200 pl-4 ml-4 -mt-1">
                        <p className={`text-sm mb-1 ${step.completed ? 'text-gray-900' : 'text-gray-500'}`}>
                          {step.event}
                        </p>
                        <p className="text-xs text-gray-500">{step.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="px-6 pb-6 flex gap-3">
                <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition text-sm">
                  <MessageSquare className="w-4 h-4" />
                  Contact Recruiter
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition text-sm">
                  <FileText className="w-4 h-4" />
                  View Application
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredApplications.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <div className="text-gray-400 mb-4">
            <FileText className="w-16 h-16 mx-auto opacity-50" />
          </div>
          <p className="text-gray-600">No applications found in this category</p>
        </div>
      )}
    </div>
  );
}
