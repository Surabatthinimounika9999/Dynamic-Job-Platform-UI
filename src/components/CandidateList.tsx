import { useState } from 'react';
import { Search, Filter, Download, Mail, Phone, MapPin, Star, Eye, CheckCircle } from 'lucide-react';

export default function CandidateList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const candidates = [
    {
      id: 1,
      name: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      phone: '+1 (555) 123-4567',
      position: 'Senior Frontend Developer',
      experience: '7 years',
      location: 'San Francisco, CA',
      skills: ['React', 'TypeScript', 'Node.js', 'AWS'],
      education: 'BS Computer Science - Stanford',
      status: 'interview',
      matchScore: 95,
      appliedDate: '2024-12-28',
      salary: '$120K',
      availability: 'Immediate',
      rating: 4.8
    },
    {
      id: 2,
      name: 'Michael Chen',
      email: 'michael.c@email.com',
      phone: '+1 (555) 234-5678',
      position: 'Full Stack Engineer',
      experience: '5 years',
      location: 'New York, NY',
      skills: ['React', 'Python', 'AWS', 'Docker'],
      education: 'MS Software Engineering - MIT',
      status: 'under_review',
      matchScore: 88,
      appliedDate: '2024-12-27',
      salary: '$110K',
      availability: '2 weeks',
      rating: 4.5
    },
    {
      id: 3,
      name: 'Emily Davis',
      email: 'emily.d@email.com',
      phone: '+1 (555) 345-6789',
      position: 'UI/UX Developer',
      experience: '4 years',
      location: 'Austin, TX',
      skills: ['React', 'Figma', 'CSS', 'Animation'],
      education: 'BS Design - RISD',
      status: 'shortlisted',
      matchScore: 92,
      appliedDate: '2024-12-26',
      salary: '$95K',
      availability: '1 month',
      rating: 4.7
    },
    {
      id: 4,
      name: 'David Wilson',
      email: 'david.w@email.com',
      phone: '+1 (555) 456-7890',
      position: 'Backend Developer',
      experience: '6 years',
      location: 'Seattle, WA',
      skills: ['Node.js', 'MongoDB', 'Docker', 'Kubernetes'],
      education: 'BS Computer Science - UW',
      status: 'new',
      matchScore: 85,
      appliedDate: '2024-12-28',
      salary: '$115K',
      availability: 'Immediate',
      rating: 4.6
    },
    {
      id: 5,
      name: 'Lisa Anderson',
      email: 'lisa.a@email.com',
      phone: '+1 (555) 567-8901',
      position: 'DevOps Engineer',
      experience: '8 years',
      location: 'Boston, MA',
      skills: ['AWS', 'Terraform', 'Kubernetes', 'CI/CD'],
      education: 'MS Cloud Computing - Georgia Tech',
      status: 'shortlisted',
      matchScore: 90,
      appliedDate: '2024-12-25',
      salary: '$130K',
      availability: '3 weeks',
      rating: 4.9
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

  return (
    <div className="space-y-6">
      {/* Search and Filter */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search candidates by name, skills, or position..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
            />
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition">
              <Filter className="w-5 h-5" />
              Filters
            </button>
            <button className="flex items-center gap-2 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
              <Download className="w-5 h-5" />
              Export
            </button>
          </div>
        </div>

        {/* Quick Filters */}
        <div className="flex flex-wrap gap-2">
          {['all', 'new', 'shortlisted', 'interview'].map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 py-2 rounded-lg text-sm transition ${
                selectedFilter === filter
                  ? 'bg-gradient-to-r from-green-600 to-teal-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <span className="capitalize">{filter}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Candidates Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {candidates.map((candidate) => (
          <div key={candidate.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-500 rounded-full flex items-center justify-center text-white text-xl">
                  {candidate.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3 className="text-lg mb-1">{candidate.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{candidate.position}</p>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${
                            i < Math.floor(candidate.rating)
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-gray-500">{candidate.rating}</span>
                  </div>
                </div>
              </div>
              {getStatusBadge(candidate.status)}
            </div>

            {/* Match Score */}
            <div className="mb-4 p-3 bg-gradient-to-r from-green-50 to-teal-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Match Score</span>
                <span className="text-green-600">{candidate.matchScore}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-green-500 to-teal-500 h-2 rounded-full"
                  style={{ width: `${candidate.matchScore}%` }}
                />
              </div>
            </div>

            {/* Details */}
            <div className="space-y-2 mb-4 text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{candidate.location}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Mail className="w-4 h-4" />
                <span>{candidate.email}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Phone className="w-4 h-4" />
                <span>{candidate.phone}</span>
              </div>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
              <div>
                <p className="text-gray-500 text-xs mb-1">Experience</p>
                <p className="text-gray-900">{candidate.experience}</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs mb-1">Expected Salary</p>
                <p className="text-gray-900">{candidate.salary}</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs mb-1">Availability</p>
                <p className="text-gray-900">{candidate.availability}</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs mb-1">Applied</p>
                <p className="text-gray-900">{candidate.appliedDate}</p>
              </div>
            </div>

            {/* Skills */}
            <div className="mb-4">
              <p className="text-xs text-gray-500 mb-2">Key Skills</p>
              <div className="flex flex-wrap gap-1">
                {candidate.skills.slice(0, 4).map((skill, idx) => (
                  <span key={idx} className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-lg hover:shadow-lg transition text-sm">
                <Eye className="w-4 h-4" />
                View Profile
              </button>
              <button className="flex items-center justify-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition text-sm">
                <CheckCircle className="w-4 h-4" />
                Shortlist
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
