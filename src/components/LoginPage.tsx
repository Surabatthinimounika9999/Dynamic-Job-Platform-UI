import { useState } from 'react';
import { Briefcase, UserCircle, Shield } from 'lucide-react';

interface LoginPageProps {
  onLogin: (role: 'jobseeker' | 'recruiter' | 'admin', name: string, email: string) => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [selectedRole, setSelectedRole] = useState<'jobseeker' | 'recruiter' | 'admin'>('jobseeker');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = email.split('@')[0];
    onLogin(selectedRole, name, email);
  };

  const roles = [
    {
      id: 'jobseeker' as const,
      title: 'Job Seeker',
      description: 'Find your dream job',
      icon: UserCircle,
      color: 'blue'
    },
    {
      id: 'recruiter' as const,
      title: 'Recruiter',
      description: 'Discover top talent',
      icon: Briefcase,
      color: 'green'
    },
    {
      id: 'admin' as const,
      title: 'Administrator',
      description: 'Manage the platform',
      icon: Shield,
      color: 'purple'
    }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 px-4">
      <div className="max-w-5xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-5xl mb-4">JobMagica</h1>
          <p className="text-gray-600">Your AI-Powered Career Platform</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="grid md:grid-cols-2 gap-0">
            {/* Role Selection */}
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-8 text-white">
              <h2 className="text-2xl mb-6">Select Your Role</h2>
              <div className="space-y-4">
                {roles.map((role) => {
                  const Icon = role.icon;
                  return (
                    <button
                      key={role.id}
                      onClick={() => setSelectedRole(role.id)}
                      className={`w-full p-4 rounded-xl transition-all ${
                        selectedRole === role.id
                          ? 'bg-white text-gray-900 shadow-lg'
                          : 'bg-white/10 hover:bg-white/20'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-lg ${
                          selectedRole === role.id
                            ? 'bg-gradient-to-br from-blue-600 to-purple-600 text-white'
                            : 'bg-white/10'
                        }`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <div className="text-left">
                          <div>{role.title}</div>
                          <div className={`text-sm ${
                            selectedRole === role.id ? 'text-gray-600' : 'text-white/70'
                          }`}>
                            {role.description}
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Login Form */}
            <div className="p-8">
              <h2 className="text-2xl mb-6">Sign In</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                    placeholder="your.email@example.com"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                    placeholder="••••••••"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg hover:shadow-lg transition-all"
                >
                  Sign In as {roles.find(r => r.id === selectedRole)?.title}
                </button>

                <div className="text-center text-sm text-gray-500">
                  <p>Demo: Use any email/password to login</p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
