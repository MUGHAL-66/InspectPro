import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { StatusBadge } from '../StatusBadge';
import { 
  ClipboardList, 
  MapPin, 
  AlertTriangle, 
  CheckCircle, 
  Calendar,
  Plus,
  TrendingUp,
  Users,
  Building2
} from 'lucide-react';

interface DashboardProps {
  userRole: 'inspector' | 'admin';
  onNavigate: (page: string) => void;
}

export function Dashboard({ userRole, onNavigate }: DashboardProps) {
  const inspectorKPIs = [
    {
      title: "Today's Visits",
      value: "4",
      change: "+2 from yesterday",
      icon: MapPin,
      color: "text-blue-400",
    },
    {
      title: "Pending Reports",
      value: "2",
      change: "Due by 5 PM",
      icon: ClipboardList,
      color: "text-amber-400",
    },
    {
      title: "Violations Found",
      value: "7",
      change: "This week",
      icon: AlertTriangle,
      color: "text-red-400",
    },
    {
      title: "Completed",
      value: "18",
      change: "This month",
      icon: CheckCircle,
      color: "text-green-400",
    },
  ];

  const adminKPIs = [
    {
      title: "Active Inspectors",
      value: "24",
      change: "+3 this month",
      icon: Users,
      color: "text-blue-400",
    },
    {
      title: "Total Inspections",
      value: "156",
      change: "This week",
      icon: ClipboardList,
      color: "text-green-400",
    },
    {
      title: "Violations",
      value: "23",
      change: "-15% from last week",
      icon: AlertTriangle,
      color: "text-red-400",
    },
    {
      title: "Compliance Rate",
      value: "92%",
      change: "+5% this month",
      icon: TrendingUp,
      color: "text-green-400",
    },
  ];

  const kpis = userRole === 'admin' ? adminKPIs : inspectorKPIs;

  const upcomingInspections = [
    {
      id: 1,
      name: "Mario's Italian Restaurant",
      address: "123 Main St, Downtown",
      time: "10:00 AM",
      type: "Routine",
      status: "scheduled" as const,
    },
    {
      id: 2,
      name: "Fresh Market Deli",
      address: "456 Oak Ave, Midtown",
      time: "2:00 PM",
      type: "Follow-up",
      status: "in-progress" as const,
    },
    {
      id: 3,
      name: "Golden Dragon Buffet",
      address: "789 Pine St, Eastside",
      time: "4:00 PM",
      type: "Complaint",
      status: "scheduled" as const,
    },
  ];

  const recentReports = [
    {
      id: 1,
      name: "Burger Palace",
      date: "2 hours ago",
      status: "passed" as const,
      score: 95,
    },
    {
      id: 2,
      name: "Corner Cafe",
      date: "1 day ago",
      status: "conditional" as const,
      score: 78,
    },
    {
      id: 3,
      name: "Pizza Express",
      date: "2 days ago",
      status: "failed" as const,
      score: 62,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">
            {userRole === 'admin' ? 'Admin Dashboard' : 'Inspector Dashboard'}
          </h1>
          <p className="text-muted-foreground">
            {userRole === 'admin' 
              ? 'Monitor team performance and system metrics'
              : 'Track your inspections and manage your schedule'
            }
          </p>
        </div>
        <Button onClick={() => onNavigate('new-inspection')} className="gap-2">
          <Plus className="h-4 w-4" />
          {userRole === 'admin' ? 'New Assignment' : 'Start New Inspection'}
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">{kpi.title}</p>
                    <p className="text-2xl font-bold">{kpi.value}</p>
                    <p className="text-xs text-muted-foreground">{kpi.change}</p>
                  </div>
                  <Icon className={`h-12 w-12 ${kpi.color}`} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Map Widget / Upcoming Inspections */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              {userRole === 'admin' ? 'Active Inspections' : 'Today\'s Schedule'}
            </CardTitle>
            <CardDescription>
              {userRole === 'admin' 
                ? 'Real-time inspection locations'
                : 'Your upcoming inspection locations'
              }
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Simulated Map Area */}
            <div className="h-48 bg-muted/20 rounded-lg border-2 border-dashed border-border flex items-center justify-center">
              <div className="text-center space-y-2">
                <MapPin className="h-8 w-8 text-muted-foreground mx-auto" />
                <p className="text-sm text-muted-foreground">Interactive map would appear here</p>
                <Badge variant="outline">GPS Integration Required</Badge>
              </div>
            </div>
            
            {/* Upcoming Inspections List */}
            <div className="space-y-3">
              {upcomingInspections.map((inspection) => (
                <div key={inspection.id} className="flex items-center justify-between p-3 bg-muted/10 rounded-lg border">
                  <div className="space-y-1">
                    <h4 className="font-medium">{inspection.name}</h4>
                    <p className="text-sm text-muted-foreground">{inspection.address}</p>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3 w-3" />
                      <span className="text-xs">{inspection.time}</span>
                      <Badge variant="outline" className="text-xs">{inspection.type}</Badge>
                    </div>
                  </div>
                  <StatusBadge 
                    status={inspection.status === 'in-progress' ? 'pending' : 'passed'} 
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Reports */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ClipboardList className="h-5 w-5" />
              Recent Reports
            </CardTitle>
            <CardDescription>
              {userRole === 'admin' 
                ? 'Latest inspection reports from your team'
                : 'Your recently completed inspections'
              }
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentReports.map((report) => (
              <div key={report.id} className="flex items-center justify-between p-4 bg-muted/10 rounded-lg border">
                <div className="space-y-1">
                  <h4 className="font-medium">{report.name}</h4>
                  <p className="text-sm text-muted-foreground">{report.date}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-sm">Score: {report.score}/100</span>
                  </div>
                </div>
                <StatusBadge status={report.status} />
              </div>
            ))}
            
            <Button 
              variant="outline" 
              className="w-full"
              onClick={() => onNavigate('reports')}
            >
              View All Reports
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Common tasks and shortcuts
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button 
              variant="outline" 
              className="h-20 flex-col gap-2"
              onClick={() => onNavigate('new-inspection')}
            >
              <Plus className="h-6 w-6" />
              New Inspection
            </Button>
            <Button 
              variant="outline" 
              className="h-20 flex-col gap-2"
              onClick={() => onNavigate('reports')}
            >
              <ClipboardList className="h-6 w-6" />
              View Reports
            </Button>
            {userRole === 'admin' && (
              <>
                <Button 
                  variant="outline" 
                  className="h-20 flex-col gap-2"
                  onClick={() => onNavigate('analytics')}
                >
                  <TrendingUp className="h-6 w-6" />
                  Analytics
                </Button>
                <Button 
                  variant="outline" 
                  className="h-20 flex-col gap-2"
                  onClick={() => onNavigate('team')}
                >
                  <Users className="h-6 w-6" />
                  Team Management
                </Button>
              </>
            )}
            {userRole === 'inspector' && (
              <>
                <Button 
                  variant="outline" 
                  className="h-20 flex-col gap-2"
                  onClick={() => onNavigate('vendors')}
                >
                  <Building2 className="h-6 w-6" />
                  Vendor Profiles
                </Button>
                <Button 
                  variant="outline" 
                  className="h-20 flex-col gap-2"
                  onClick={() => onNavigate('settings')}
                >
                  <CheckCircle className="h-6 w-6" />
                  Settings
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}