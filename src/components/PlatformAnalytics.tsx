import { TrendingUp, Users, Briefcase, Activity, ArrowUp, ArrowDown } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function PlatformAnalytics() {
  const userGrowthData = [
    { month: 'Jul', jobseekers: 420, recruiters: 45 },
    { month: 'Aug', jobseekers: 580, recruiters: 62 },
    { month: 'Sep', jobseekers: 750, recruiters: 78 },
    { month: 'Oct', jobseekers: 920, recruiters: 95 },
    { month: 'Nov', jobseekers: 1240, recruiters: 118 },
    { month: 'Dec', jobseekers: 1680, recruiters: 145 }
  ];

  const applicationData = [
    { week: 'Week 1', applications: 145, interviews: 32, offers: 8 },
    { week: 'Week 2', applications: 189, interviews: 45, offers: 12 },
    { week: 'Week 3', applications: 234, interviews: 58, offers: 15 },
    { week: 'Week 4', applications: 276, interviews: 67, offers: 18 }
  ];

  const keyMetrics = [
    {
      label: 'Total Users',
      value: '2,547',
      change: '+12.5%',
      trend: 'up',
      icon: Users,
      color: 'blue'
    },
    {
      label: 'Active Jobs',
      value: '342',
      change: '+8.3%',
      trend: 'up',
      icon: Briefcase,
      color: 'green'
    },
    {
      label: 'Applications',
      value: '1,284',
      change: '+15.7%',
      trend: 'up',
      icon: Activity,
      color: 'purple'
    },
    {
      label: 'Success Rate',
      value: '76.2%',
      change: '+2.1%',
      trend: 'up',
      icon: TrendingUp,
      color: 'orange'
    }
  ];

  const topPerformingJobs = [
    { title: 'Senior Frontend Developer', applications: 145, views: 1240 },
    { title: 'Full Stack Engineer', applications: 132, views: 980 },
    { title: 'DevOps Engineer', applications: 98, views: 856 },
    { title: 'UI/UX Developer', applications: 87, views: 734 },
    { title: 'Backend Developer', applications: 76, views: 623 }
  ];

  const userEngagement = [
    { metric: 'Avg. Session Duration', value: '12:34 min', change: '+5.2%' },
    { metric: 'Daily Active Users', value: '1,234', change: '+8.7%' },
    { metric: 'Profile Completion Rate', value: '78%', change: '+3.4%' },
    { metric: 'Message Response Rate', value: '85%', change: '+2.1%' }
  ];

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {keyMetrics.map((metric, index) => {
          const Icon = metric.icon;
          const TrendIcon = metric.trend === 'up' ? ArrowUp : ArrowDown;
          
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 bg-${metric.color}-100 rounded-lg`}>
                  <Icon className={`w-6 h-6 text-${metric.color}-600`} />
                </div>
                <div className={`flex items-center gap-1 text-xs ${
                  metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}>
                  <TrendIcon className="w-3 h-3" />
                  {metric.change}
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-1">{metric.label}</p>
              <p className="text-2xl">{metric.value}</p>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Growth Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg mb-4">User Growth</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={userGrowthData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="jobseekers" stroke="#3b82f6" strokeWidth={2} name="Job Seekers" />
              <Line type="monotone" dataKey="recruiters" stroke="#10b981" strokeWidth={2} name="Recruiters" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Application Funnel Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg mb-4">Application Funnel</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={applicationData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="applications" fill="#3b82f6" name="Applications" />
              <Bar dataKey="interviews" fill="#8b5cf6" name="Interviews" />
              <Bar dataKey="offers" fill="#10b981" name="Offers" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Performing Jobs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg mb-4">Top Performing Job Postings</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Job Title</th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Applications</th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Views</th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Conversion Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {topPerformingJobs.map((job, index) => {
                const conversionRate = ((job.applications / job.views) * 100).toFixed(1);
                return (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="text-sm">{job.title}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-600">{job.applications}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-600">{job.views}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                            style={{ width: `${conversionRate}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-600">{conversionRate}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* User Engagement Metrics */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg mb-4">User Engagement</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {userEngagement.map((item, index) => (
            <div key={index} className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">{item.metric}</p>
              <div className="flex items-end justify-between">
                <p className="text-2xl">{item.value}</p>
                <span className="text-xs text-green-600 flex items-center gap-1">
                  <ArrowUp className="w-3 h-3" />
                  {item.change}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
