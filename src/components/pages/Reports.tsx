import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { StatusBadge } from '../StatusBadge';
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Calendar,
  Grid,
  List,
  FileText,
  TrendingUp
} from 'lucide-react';

interface ReportsProps {
  userRole: 'inspector' | 'admin';
}

export function Reports({ userRole }: ReportsProps) {
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');
  const [searchTerm, setSearchTerm] = useState('');

  const mockReports = [
    {
      id: 'INS-2024-001',
      venueName: 'Mario\'s Italian Restaurant',
      address: '123 Main St, Downtown',
      date: '2024-03-15',
      inspector: 'Sarah Johnson',
      status: 'passed' as const,
      score: 95,
      violations: 0,
      type: 'Routine',
    },
    {
      id: 'INS-2024-002',
      venueName: 'Fresh Market Deli',
      address: '456 Oak Ave, Midtown',
      date: '2024-03-14',
      inspector: 'Michael Chen',
      status: 'conditional' as const,
      score: 78,
      violations: 3,
      type: 'Follow-up',
    },
    {
      id: 'INS-2024-003',
      venueName: 'Golden Dragon Buffet',
      address: '789 Pine St, Eastside',
      date: '2024-03-13',
      inspector: 'Emma Rodriguez',
      status: 'failed' as const,
      score: 62,
      violations: 8,
      type: 'Complaint',
    },
    {
      id: 'INS-2024-004',
      venueName: 'Corner Cafe',
      address: '321 Elm St, Uptown',
      date: '2024-03-12',
      inspector: 'David Park',
      status: 'passed' as const,
      score: 88,
      violations: 1,
      type: 'Routine',
    },
    {
      id: 'INS-2024-005',
      venueName: 'Pizza Express',
      address: '654 Maple Ave, Westside',
      date: '2024-03-11',
      inspector: 'Lisa Wang',
      status: 'conditional' as const,
      score: 72,
      violations: 5,
      type: 'Re-inspection',
    },
  ];

  const filteredReports = mockReports.filter(report =>
    report.venueName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    report.inspector.toLowerCase().includes(searchTerm.toLowerCase()) ||
    report.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const TableView = () => (
    <Card>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Inspection ID</TableHead>
              <TableHead>Venue</TableHead>
              <TableHead>Date</TableHead>
              {userRole === 'admin' && <TableHead>Inspector</TableHead>}
              <TableHead>Type</TableHead>
              <TableHead>Score</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredReports.map((report) => (
              <TableRow key={report.id}>
                <TableCell className="font-mono text-sm">{report.id}</TableCell>
                <TableCell>
                  <div>
                    <div className="font-medium">{report.venueName}</div>
                    <div className="text-sm text-muted-foreground">{report.address}</div>
                  </div>
                </TableCell>
                <TableCell>{new Date(report.date).toLocaleDateString()}</TableCell>
                {userRole === 'admin' && <TableCell>{report.inspector}</TableCell>}
                <TableCell>
                  <Badge variant="outline">{report.type}</Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{report.score}/100</span>
                    {report.violations > 0 && (
                      <Badge variant="destructive" className="text-xs">
                        {report.violations} violations
                      </Badge>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <StatusBadge status={report.status} />
                </TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );

  const CardView = () => (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredReports.map((report) => (
        <Card key={report.id} className="hover:bg-card/80 transition-colors">
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-lg">{report.venueName}</CardTitle>
                <CardDescription className="text-sm">{report.address}</CardDescription>
              </div>
              <StatusBadge status={report.status} />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Inspection ID:</span>
              <span className="font-mono">{report.id}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Date:</span>
              <span>{new Date(report.date).toLocaleDateString()}</span>
            </div>
            {userRole === 'admin' && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Inspector:</span>
                <span>{report.inspector}</span>
              </div>
            )}
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Score:</span>
              <div className="flex items-center gap-2">
                <span className="font-medium">{report.score}/100</span>
                {report.violations > 0 && (
                  <Badge variant="destructive" className="text-xs">
                    {report.violations}
                  </Badge>
                )}
              </div>
            </div>
            <div className="flex items-center justify-between">
              <Badge variant="outline">{report.type}</Badge>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Inspection Reports</h1>
          <p className="text-muted-foreground">
            {userRole === 'admin' 
              ? 'View and manage all inspection reports'
              : 'Your inspection history and reports'
            }
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Export All
          </Button>
          <Button variant="outline" className="gap-2">
            <FileText className="h-4 w-4" />
            Generate Report
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Reports</p>
                <p className="text-2xl font-bold">147</p>
              </div>
              <FileText className="h-8 w-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Passed</p>
                <p className="text-2xl font-bold text-green-400">89</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-400" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Conditional</p>
                <p className="text-2xl font-bold text-amber-400">35</p>
              </div>
              <TrendingUp className="h-8 w-8 text-amber-400" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Failed</p>
                <p className="text-2xl font-bold text-red-400">23</p>
              </div>
              <TrendingUp className="h-8 w-8 text-red-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex gap-4 items-center w-full md:w-auto">
              <div className="relative flex-1 md:w-80">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search reports..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button variant="outline" className="gap-2 shrink-0">
                <Filter className="h-4 w-4" />
                Filters
              </Button>
              <Button variant="outline" className="gap-2 shrink-0">
                <Calendar className="h-4 w-4" />
                Date Range
              </Button>
            </div>
            <div className="flex gap-2">
              <Button
                variant={viewMode === 'table' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('table')}
              >
                <List className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'cards' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('cards')}
              >
                <Grid className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Reports Content */}
      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All Reports</TabsTrigger>
          <TabsTrigger value="passed">Passed</TabsTrigger>
          <TabsTrigger value="conditional">Conditional</TabsTrigger>
          <TabsTrigger value="failed">Failed</TabsTrigger>
        </TabsList>
        
        <TabsContent value="all" className="mt-6">
          {viewMode === 'table' ? <TableView /> : <CardView />}
        </TabsContent>
        
        <TabsContent value="passed" className="mt-6">
          {viewMode === 'table' ? <TableView /> : <CardView />}
        </TabsContent>
        
        <TabsContent value="conditional" className="mt-6">
          {viewMode === 'table' ? <TableView /> : <CardView />}
        </TabsContent>
        
        <TabsContent value="failed" className="mt-6">
          {viewMode === 'table' ? <TableView /> : <CardView />}
        </TabsContent>
      </Tabs>
    </div>
  );
}