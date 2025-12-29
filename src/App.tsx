import { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import LoginPage from './components/LoginPage';
import JobSeekerDashboard from './components/JobSeekerDashboard';
import RecruiterDashboard from './components/RecruiterDashboard';
import AdminDashboard from './components/AdminDashboard';
import Navigation from './components/Navigation';
import NotificationCenter from './components/NotificationCenter';

type UserRole = 'jobseeker' | 'recruiter' | 'admin' | null;

export default function App() {
  const [currentUser, setCurrentUser] = useState<{
    role: UserRole;
    name: string;
    email: string;
  } | null>(null);

  const handleLogin = (role: UserRole, name: string, email: string) => {
    setCurrentUser({ role, name, email });
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  return (
    <AuthProvider>
      <NotificationProvider>
        <div className="min-h-screen bg-gray-50">
          {!currentUser ? (
            <LoginPage onLogin={handleLogin} />
          ) : (
            <>
              <Navigation user={currentUser} onLogout={handleLogout} />
              <NotificationCenter />
              <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {currentUser.role === 'jobseeker' && (
                  <JobSeekerDashboard user={currentUser} />
                )}
                {currentUser.role === 'recruiter' && (
                  <RecruiterDashboard user={currentUser} />
                )}
                {currentUser.role === 'admin' && (
                  <AdminDashboard user={currentUser} />
                )}
              </main>
            </>
          )}
        </div>
      </NotificationProvider>
    </AuthProvider>
  );
}
