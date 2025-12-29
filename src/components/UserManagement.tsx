import { useState } from 'react';
import { Search, Filter, MoreVertical, Shield, Lock, CheckCircle, XCircle, Mail } from 'lucide-react';

export default function UserManagement() {
  const [selectedRole, setSelectedRole] = useState('all');

  const users = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john.doe@example.com',
      role: 'jobseeker',
      status: 'active',
      joinDate: '2024-11-15',
      lastActive: '2 hours ago',
      applications: 12,
      profileComplete: 85
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      email: 'sarah.j@company.com',
      role: 'recruiter',
      status: 'active',
      joinDate: '2024-10-20',
      lastActive: '1 day ago',
      jobPostings: 8,
      candidates: 45
    },
    {
      id: 3,
      name: 'Mike Chen',
      email: 'mike.c@startup.com',
      role: 'recruiter',
      status: 'active',
      joinDate: '2024-12-01',
      lastActive: '5 minutes ago',
      jobPostings: 3,
      candidates: 28
    },
    {
      id: 4,
      name: 'Emily Davis',
      email: 'emily.d@email.com',
      role: 'jobseeker',
      status: 'active',
      joinDate: '2024-12-10',
      lastActive: '3 hours ago',
      applications: 8,
      profileComplete: 92
    },
    {
      id: 5,
      name: 'David Wilson',
      email: 'david.w@suspended.com',
      role: 'jobseeker',
      status: 'suspended',
      joinDate: '2024-09-15',
      lastActive: '2 weeks ago',
      applications: 5,
      profileComplete: 45
    },
    {
      id: 6,
      name: 'Lisa Anderson',
      email: 'lisa.a@admin.com',
      role: 'admin',
      status: 'active',
      joinDate: '2024-01-01',
      lastActive: '10 minutes ago',
      actions: 'Platform Management'
    }
  ];

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      active: { icon: CheckCircle, color: 'bg-green-100 text-green-700' },
      suspended: { icon: Lock, color: 'bg-red-100 text-red-700' },
      pending: { icon: Shield, color: 'bg-yellow-100 text-yellow-700' }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig];
    const Icon = config.icon;
    
    return (
      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs ${config.color}`}>
        <Icon className="w-3 h-3" />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const getRoleBadge = (role: string) => {
    const roleConfig = {
      jobseeker: { color: 'bg-blue-100 text-blue-700', label: 'Job Seeker' },
      recruiter: { color: 'bg-green-100 text-green-700', label: 'Recruiter' },
      admin: { color: 'bg-purple-100 text-purple-700', label: 'Administrator' }
    };
    
    const config = roleConfig[role as keyof typeof roleConfig];
    
    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs ${config.color}`}>
        {config.label}
      </span>
    );
  };

  const filteredUsers = selectedRole === 'all' 
    ? users 
    : users.filter(user => user.role === selectedRole);

  return (
    <div className="space-y-6">
      {/* Header and Search */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl mb-4">User Management</h2>
        
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search users by name or email..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition">
            <Filter className="w-5 h-5" />
            Advanced Filters
          </button>
        </div>

        {/* Role Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {['all', 'jobseeker', 'recruiter', 'admin'].map((role) => (
            <button
              key={role}
              onClick={() => setSelectedRole(role)}
              className={`px-4 py-2 rounded-lg text-sm transition ${
                selectedRole === role
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <span className="capitalize">{role === 'all' ? 'All Users' : role === 'jobseeker' ? 'Job Seekers' : role === 'admin' ? 'Administrators' : role}</span>
            </button>
          ))}
        </div>
      </div>

      {/* User Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <p className="text-3xl mb-2">{users.length}</p>
          <p className="text-sm text-gray-600">Total Users</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <p className="text-3xl text-blue-600 mb-2">
            {users.filter(u => u.role === 'jobseeker').length}
          </p>
          <p className="text-sm text-gray-600">Job Seekers</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <p className="text-3xl text-green-600 mb-2">
            {users.filter(u => u.role === 'recruiter').length}
          </p>
          <p className="text-sm text-gray-600">Recruiters</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <p className="text-3xl text-purple-600 mb-2">
            {users.filter(u => u.role === 'admin').length}
          </p>
          <p className="text-sm text-gray-600">Admins</p>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">User</th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Role</th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Join Date</th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Last Active</th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Stats</th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div className="text-sm">{user.name}</div>
                        <div className="text-xs text-gray-500">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {getRoleBadge(user.role)}
                  </td>
                  <td className="px-6 py-4">
                    {getStatusBadge(user.status)}
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-600">{user.joinDate}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-600">{user.lastActive}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-600">
                      {user.role === 'jobseeker' && (
                        <div>
                          <div>{user.applications} applications</div>
                          <div className="text-xs text-gray-500">Profile: {user.profileComplete}%</div>
                        </div>
                      )}
                      {user.role === 'recruiter' && (
                        <div>
                          <div>{user.jobPostings} jobs</div>
                          <div className="text-xs text-gray-500">{user.candidates} candidates</div>
                        </div>
                      )}
                      {user.role === 'admin' && (
                        <div className="text-xs">{user.actions}</div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition" title="Send Message">
                        <Mail className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition" title="More Options">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
