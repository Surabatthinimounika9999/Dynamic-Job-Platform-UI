import { useState } from 'react';
import { Plus, Edit, Trash2, Eye, Users, Clock, MapPin, DollarSign, Briefcase } from 'lucide-react';

export default function JobPostings() {
  const [showCreateModal, setShowCreateModal] = useState(false);

  const jobPostings = [
    {
      id: 1,
      title: 'Senior Frontend Developer',
      department: 'Engineering',
      location: 'San Francisco, CA',
      type: 'Full-time',
      salary: '$120K - $150K',
      status: 'active',
      postedDate: '2024-12-15',
      applicants: 45,
      views: 342,
      description: 'We are seeking an experienced React developer...',
      requirements: ['5+ years React', 'TypeScript', 'Node.js'],
      remote: true
    },
    {
      id: 2,
      title: 'Full Stack Engineer',
      department: 'Engineering',
      location: 'New York, NY',
      type: 'Full-time',
      salary: '$110K - $140K',
      status: 'active',
      postedDate: '2024-12-20',
      applicants: 32,
      views: 256,
      description: 'Join our team to build scalable web applications...',
      requirements: ['React', 'Python', 'AWS'],
      remote: true
    },
    {
      id: 3,
      title: 'UI/UX Developer',
      department: 'Design',
      location: 'Austin, TX',
      type: 'Full-time',
      salary: '$95K - $125K',
      status: 'active',
      postedDate: '2024-12-22',
      applicants: 28,
      views: 189,
      description: 'Create beautiful and intuitive user experiences...',
      requirements: ['React', 'Figma', 'CSS'],
      remote: true
    },
    {
      id: 4,
      title: 'Backend Developer',
      department: 'Engineering',
      location: 'Seattle, WA',
      type: 'Full-time',
      salary: '$115K - $145K',
      status: 'closed',
      postedDate: '2024-12-01',
      applicants: 67,
      views: 523,
      description: 'Build robust backend systems and APIs...',
      requirements: ['Node.js', 'MongoDB', 'Docker'],
      remote: false
    },
    {
      id: 5,
      title: 'DevOps Engineer',
      department: 'Operations',
      location: 'Remote',
      type: 'Full-time',
      salary: '$125K - $160K',
      status: 'active',
      postedDate: '2024-12-18',
      applicants: 38,
      views: 412,
      description: 'Manage and optimize our cloud infrastructure...',
      requirements: ['AWS', 'Kubernetes', 'Terraform'],
      remote: true
    }
  ];

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      active: { label: 'Active', color: 'bg-green-100 text-green-700' },
      closed: { label: 'Closed', color: 'bg-red-100 text-red-700' },
      draft: { label: 'Draft', color: 'bg-gray-100 text-gray-700' }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig];
    
    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs ${config.color}`}>
        {config.label}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-xl mb-2">Job Postings</h2>
            <p className="text-sm text-gray-600">Manage your open positions and track applicants</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-lg hover:shadow-lg transition"
          >
            <Plus className="w-5 h-5" />
            Create Job Posting
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-2xl mb-1">8</p>
            <p className="text-xs text-gray-600">Total Jobs</p>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <p className="text-2xl text-green-600 mb-1">6</p>
            <p className="text-xs text-gray-600">Active</p>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <p className="text-2xl text-blue-600 mb-1">210</p>
            <p className="text-xs text-gray-600">Total Applicants</p>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <p className="text-2xl text-purple-600 mb-1">1.7K</p>
            <p className="text-xs text-gray-600">Total Views</p>
          </div>
        </div>
      </div>

      {/* Job Listings */}
      <div className="space-y-4">
        {jobPostings.map((job) => (
          <div key={job.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-teal-500 rounded-lg flex items-center justify-center text-white flex-shrink-0">
                  <Briefcase className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg">{job.title}</h3>
                    {getStatusBadge(job.status)}
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{job.department}</p>
                  <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign className="w-4 h-4" />
                      {job.salary}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      Posted {job.postedDate}
                    </span>
                    {job.remote && (
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                        Remote
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition">
                  <Edit className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-600 hover:bg-red-100 hover:text-red-600 rounded-lg transition">
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            <p className="text-sm text-gray-600 mb-4">{job.description}</p>

            {/* Requirements */}
            <div className="mb-4">
              <p className="text-xs text-gray-500 mb-2">Requirements</p>
              <div className="flex flex-wrap gap-2">
                {job.requirements.map((req, idx) => (
                  <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                    {req}
                  </span>
                ))}
              </div>
            </div>

            {/* Stats and Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <Users className="w-4 h-4" />
                  <span>{job.applicants} applicants</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Eye className="w-4 h-4" />
                  <span>{job.views} views</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition text-sm">
                  View Applicants
                </button>
                <button className="px-4 py-2 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-lg hover:shadow-lg transition text-sm">
                  Manage
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Job Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl">Create New Job Posting</h3>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            <form className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-2">Job Title</label>
                <input
                  type="text"
                  placeholder="e.g. Senior Frontend Developer"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Department</label>
                  <input
                    type="text"
                    placeholder="Engineering"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Job Type</label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none">
                    <option>Full-time</option>
                    <option>Part-time</option>
                    <option>Contract</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Location</label>
                  <input
                    type="text"
                    placeholder="San Francisco, CA"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Salary Range</label>
                  <input
                    type="text"
                    placeholder="$120K - $150K"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">Job Description</label>
                <textarea
                  rows={4}
                  placeholder="Describe the role and responsibilities..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none resize-none"
                />
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-lg hover:shadow-lg transition"
                >
                  Create Posting
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
