import { useState } from 'react';
import { Logo } from './Logo';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { Menu, Home, ClipboardList, FileText, BarChart3, Settings, Users, Building2 } from 'lucide-react';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  userRole?: 'inspector' | 'admin';
}

export function Navigation({ currentPage, onNavigate, userRole = 'inspector' }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);

  const inspectorNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'inspections', label: 'Inspections', icon: ClipboardList },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const adminNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'inspections', label: 'Inspections', icon: ClipboardList },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'vendors', label: 'Vendors', icon: Building2 },
    { id: 'team', label: 'Team', icon: Users },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const navItems = userRole === 'admin' ? adminNavItems : inspectorNavItems;

  const NavItems = ({ onItemClick }: { onItemClick?: () => void }) => (
    <div className="flex flex-col gap-2">
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <Button
            key={item.id}
            variant={currentPage === item.id ? 'default' : 'ghost'}
            className="justify-start gap-3 h-12"
            onClick={() => {
              onNavigate(item.id);
              onItemClick?.();
            }}
          >
            <Icon className="h-5 w-5" />
            {item.label}
          </Button>
        );
      })}
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 z-50">
        <div className="flex flex-col flex-grow pt-5 pb-4 overflow-y-auto bg-card border-r border-border">
          <div className="flex items-center flex-shrink-0 px-4">
            <Logo />
          </div>
          <div className="mt-8 flex-grow flex flex-col px-4">
            <NavItems />
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="lg:hidden">
        <div className="flex items-center justify-between h-16 px-4 bg-card border-b border-border">
          <Logo variant="icon-only" />
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <button className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-10 w-10">
                <Menu className="h-6 w-6" />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 p-0">
              <div className="flex flex-col h-full pt-5 pb-4 overflow-y-auto bg-card">
                <div className="flex items-center flex-shrink-0 px-4">
                  <Logo />
                </div>
                <div className="mt-8 flex-grow flex flex-col px-4">
                  <NavItems onItemClick={() => setIsOpen(false)} />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </>
  );
}