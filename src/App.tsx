import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { LandingPage } from './components/pages/LandingPage';
import { LoginPage } from './components/pages/LoginPage';
import { Dashboard } from './components/pages/Dashboard';
import { NewInspection } from './components/pages/NewInspection';
import { Reports } from './components/pages/Reports';
import { Analytics } from './components/pages/Analytics';
import { Settings } from './components/pages/Settings';
import { Toaster } from './components/ui/sonner';

type Page = 'landing' | 'login' | 'dashboard' | 'new-inspection' | 'inspections' | 'reports' | 'analytics' | 'vendors' | 'team' | 'settings';
type UserRole = 'inspector' | 'admin' | null;

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleNavigate = (page: Page, role?: UserRole) => {
    if (role) {
      setUserRole(role);
      setIsAuthenticated(true);
    }
    setCurrentPage(page);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole(null);
    setCurrentPage('landing');
  };

  // Public pages (no authentication required)
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background text-foreground dark">
        {currentPage === 'landing' && <LandingPage onNavigate={handleNavigate} />}
        {currentPage === 'login' && <LoginPage onNavigate={handleNavigate} />}
        <Toaster />
      </div>
    );
  }

  // Authenticated pages
  return (
    <div className="min-h-screen bg-background text-foreground dark">
      <Navigation 
        currentPage={currentPage} 
        onNavigate={handleNavigate} 
        userRole={userRole!}
      />
      
      {/* Main Content */}
      <div className="lg:pl-64">
        <div className="lg:hidden">
          {/* Mobile header space */}
          <div className="h-16"></div>
        </div>
        <main className="p-6 lg:p-8">
          {currentPage === 'dashboard' && (
            <Dashboard userRole={userRole!} onNavigate={handleNavigate} />
          )}
          {currentPage === 'new-inspection' && (
            <NewInspection onNavigate={handleNavigate} />
          )}
          {(currentPage === 'inspections' || currentPage === 'reports') && (
            <Reports userRole={userRole!} />
          )}
          {currentPage === 'analytics' && userRole === 'admin' && (
            <Analytics />
          )}
          {currentPage === 'settings' && (
            <Settings userRole={userRole!} />
          )}
          {currentPage === 'vendors' && (
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold">Vendor Profiles</h1>
                <p className="text-muted-foreground">
                  Manage restaurant and establishment profiles
                </p>
              </div>
              <div className="h-96 bg-muted/20 rounded-lg border-2 border-dashed border-border flex items-center justify-center">
                <div className="text-center space-y-2">
                  <p className="text-muted-foreground">Vendor management coming soon</p>
                </div>
              </div>
            </div>
          )}
          {currentPage === 'team' && userRole === 'admin' && (
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold">Team Management</h1>
                <p className="text-muted-foreground">
                  Manage your inspection team and assignments
                </p>
              </div>
              <div className="h-96 bg-muted/20 rounded-lg border-2 border-dashed border-border flex items-center justify-center">
                <div className="text-center space-y-2">
                  <p className="text-muted-foreground">Team management coming soon</p>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
      
      <Toaster />
    </div>
  );
}