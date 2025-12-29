import { Activity, Server, Database, Cpu, HardDrive, Zap, AlertTriangle, CheckCircle } from 'lucide-react';

export default function SystemHealth() {
  const serverMetrics = [
    { label: 'CPU Usage', value: 45, max: 100, unit: '%', status: 'healthy', icon: Cpu },
    { label: 'Memory Usage', value: 62, max: 100, unit: '%', status: 'healthy', icon: HardDrive },
    { label: 'API Response Time', value: 45, max: 200, unit: 'ms', status: 'healthy', icon: Zap },
    { label: 'Database Load', value: 38, max: 100, unit: '%', status: 'healthy', icon: Database }
  ];

  const systemServices = [
    { name: 'Web Server', status: 'operational', uptime: '99.99%', lastCheck: '2 min ago' },
    { name: 'API Gateway', status: 'operational', uptime: '99.95%', lastCheck: '1 min ago' },
    { name: 'Database Primary', status: 'operational', uptime: '100%', lastCheck: '1 min ago' },
    { name: 'Database Replica', status: 'operational', uptime: '99.98%', lastCheck: '2 min ago' },
    { name: 'Redis Cache', status: 'operational', uptime: '99.97%', lastCheck: '1 min ago' },
    { name: 'Message Queue', status: 'operational', uptime: '99.94%', lastCheck: '3 min ago' },
    { name: 'File Storage', status: 'operational', uptime: '100%', lastCheck: '2 min ago' },
    { name: 'Email Service', status: 'operational', uptime: '99.89%', lastCheck: '5 min ago' }
  ];

  const recentAlerts = [
    {
      id: 1,
      type: 'warning',
      message: 'High memory usage detected on web-server-2',
      timestamp: '10 minutes ago',
      resolved: true
    },
    {
      id: 2,
      type: 'info',
      message: 'Database backup completed successfully',
      timestamp: '1 hour ago',
      resolved: true
    },
    {
      id: 3,
      type: 'success',
      message: 'All systems passed health check',
      timestamp: '2 hours ago',
      resolved: true
    }
  ];

  const getStatusColor = (status: string) => {
    return status === 'healthy' || status === 'operational'
      ? 'text-green-600'
      : status === 'warning'
      ? 'text-yellow-600'
      : 'text-red-600';
  };

  const getStatusBg = (status: string) => {
    return status === 'healthy' || status === 'operational'
      ? 'bg-green-100'
      : status === 'warning'
      ? 'bg-yellow-100'
      : 'bg-red-100';
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
      default:
        return <Activity className="w-5 h-5 text-blue-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Overall Status */}
      <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-xl p-8 text-white">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-4 bg-white/20 rounded-full">
            <CheckCircle className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-3xl mb-2">All Systems Operational</h2>
            <p className="text-green-100">Platform is running smoothly with 99.2% uptime</p>
          </div>
        </div>
      </div>

      {/* Server Metrics */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg mb-6">Server Metrics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {serverMetrics.map((metric, index) => {
            const Icon = metric.icon;
            const percentage = (metric.value / metric.max) * 100;
            
            return (
              <div key={index} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 ${getStatusBg(metric.status)} rounded-lg`}>
                      <Icon className={`w-5 h-5 ${getStatusColor(metric.status)}`} />
                    </div>
                    <span className="text-sm">{metric.label}</span>
                  </div>
                  <span className="text-lg">
                    {metric.value}{metric.unit}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      percentage < 60
                        ? 'bg-green-500'
                        : percentage < 80
                        ? 'bg-yellow-500'
                        : 'bg-red-500'
                    }`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* System Services */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg">System Services</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Service</th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Uptime</th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Last Check</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {systemServices.map((service, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Server className="w-5 h-5 text-gray-400" />
                      <span className="text-sm">{service.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-2 px-3 py-1 ${getStatusBg(service.status)} rounded-full text-xs`}>
                      <div className={`w-2 h-2 rounded-full ${getStatusColor(service.status).replace('text', 'bg')}`}></div>
                      <span className={getStatusColor(service.status)}>{service.status}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-600">{service.uptime}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-500">{service.lastCheck}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Alerts */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg mb-4">Recent Alerts</h3>
        <div className="space-y-3">
          {recentAlerts.map((alert) => (
            <div key={alert.id} className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
              {getAlertIcon(alert.type)}
              <div className="flex-1">
                <p className="text-sm mb-1">{alert.message}</p>
                <p className="text-xs text-gray-500">{alert.timestamp}</p>
              </div>
              {alert.resolved && (
                <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded">
                  Resolved
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* API Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Activity className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">API Calls Today</p>
              <p className="text-2xl">45.2K</p>
            </div>
          </div>
          <div className="text-xs text-gray-500">+15% vs yesterday</div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Success Rate</p>
              <p className="text-2xl">99.8%</p>
            </div>
          </div>
          <div className="text-xs text-gray-500">Excellent performance</div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Zap className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Avg Response</p>
              <p className="text-2xl">45ms</p>
            </div>
          </div>
          <div className="text-xs text-gray-500">-8ms improvement</div>
        </div>
      </div>
    </div>
  );
}
