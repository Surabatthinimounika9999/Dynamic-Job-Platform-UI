import { useState } from 'react';
import { Search, MapPin, DollarSign, Clock, Bookmark, ExternalLink, Filter, Briefcase } from 'lucide-react';

export default function JobSearch() {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');
  const [selectedFilters, setSelectedFilters] = useState({
    jobType: [] as string[],
    experience: [] as string[],
    salary: [] as string[]
  });

  const jobs = [
    {
      id: 1,
      title: 'Senior React Developer',
      company: 'TechCorp Inc',
      location: 'San Francisco, CA',
      type: 'Full-time',
      salary: '$120K - $150K',
      posted: '2 days ago',
      description: 'We are looking for an experienced React developer to join our team...',
      skills: ['React', 'TypeScript', 'Node.js'],
      remote: true,
      matchScore: 95
    },
    {
      id: 2,
      title: 'Full Stack Engineer',
      company: 'StartupXYZ',
      location: 'New York, NY',
      type: 'Full-time',
      salary: '$100K - $130K',
      posted: '1 week ago',
      description: 'Join our fast-growing startup as a full stack engineer...',
      skills: ['React', 'Python', 'AWS'],
      remote: true,
      matchScore: 88
    },
    {
      id: 3,
      title: 'Frontend Developer',
      company: 'DesignStudio',
      location: 'Remote',
      type: 'Contract',
      salary: '$90K - $110K',
      posted: '3 days ago',
      description: 'Create beautiful user interfaces for our clients...',
      skills: ['React', 'CSS', 'Figma'],
      remote: true,
      matchScore: 82
    },
    {
      id: 4,
      title: 'Lead Software Engineer',
      company: 'MegaSoft Corporation',
      location: 'Seattle, WA',
      type: 'Full-time',
      salary: '$140K - $180K',
      posted: '5 days ago',
      description: 'Lead a team of engineers building next-generation software...',
      skills: ['React', 'TypeScript', 'AWS', 'Docker'],
      remote: false,
      matchScore: 92
    },
    {
      id: 5,
      title: 'UI/UX Developer',
      company: 'Creative Agency',
      location: 'Austin, TX',
      type: 'Full-time',
      salary: '$95K - $125K',
      posted: '1 day ago',
      description: 'Combine design and development skills to create amazing experiences...',
      skills: ['React', 'CSS', 'Figma', 'Animation'],
      remote: true,
      matchScore: 78
    },
    {
      id: 6,
      title: 'JavaScript Engineer',
      company: 'WebTech Solutions',
      location: 'Boston, MA',
      type: 'Full-time',
      salary: '$105K - $135K',
      posted: '4 days ago',
      description: 'Work on cutting-edge web applications using modern JavaScript...',
      skills: ['JavaScript', 'React', 'Node.js', 'MongoDB'],
      remote: true,
      matchScore: 85
    }
  ];

  const [savedJobs, setSavedJobs] = useState<number[]>([]);

  const toggleSaveJob = (jobId: number) => {
    setSavedJobs(prev =>
      prev.includes(jobId)
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    );
  };

  return (
    <div className="space-y-6">
      {/* Search Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl mb-4">Find Your Dream Job</h2>
        
        {/* Search Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="md:col-span-2 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Job title, keywords, or company..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Location..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition">
            Search Jobs
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition">
            <Filter className="w-4 h-4" />
            Filters
          </button>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-gray-600">
          Found <span className="text-blue-600">{jobs.length} jobs</span> matching your criteria
        </p>
        <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
          <option>Most Relevant</option>
          <option>Most Recent</option>
          <option>Highest Salary</option>
          <option>Best Match</option>
        </select>
      </div>

      {/* Job Listings */}
      <div className="space-y-4">
        {jobs.map((job) => (
          <div key={job.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white flex-shrink-0">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <h3 className="text-lg mb-1">{job.title}</h3>
                        <p className="text-gray-600">{job.company}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="text-right">
                          <div className="text-sm text-gray-500">Match Score</div>
                          <div className="text-blue-600">{job.matchScore}%</div>
                        </div>
                        <button
                          onClick={() => toggleSaveJob(job.id)}
                          className={`p-2 rounded-lg transition ${
                            savedJobs.includes(job.id)
                              ? 'bg-blue-100 text-blue-600'
                              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          }`}
                        >
                          <Bookmark className={`w-5 h-5 ${savedJobs.includes(job.id) ? 'fill-current' : ''}`} />
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-3">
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
                        {job.posted}
                      </span>
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">
                        {job.type}
                      </span>
                      {job.remote && (
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                          Remote
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-gray-600 mb-3">{job.description}</p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {job.skills.map((skill, idx) => (
                        <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-3">
                      <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition text-sm">
                        Apply Now
                      </button>
                      <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition text-sm">
                        <ExternalLink className="w-4 h-4" />
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
