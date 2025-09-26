import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart
} from 'recharts';
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Building2, 
  AlertTriangle,
  CheckCircle,
  Calendar,
  Download,
  Filter
} from 'lucide-react';

export function Analytics() {
  // Mock data for charts
  const violationsByCategory = [
    { category: 'Kitchen Hygiene', violations: 45, trend: 'down' },
    { category: 'Temperature Control', violations: 32, trend: 'up' },
    { category: 'Food Storage', violations: 28, trend: 'down' },
    { category: 'Staff Hygiene', violations: 22, trend: 'stable' },
    { category: 'Documentation', violations: 15, trend: 'down' },
    { category: 'Pest Control', violations: 8, trend: 'up' },
  ];

  const inspectionsTrend = [
    { month: 'Jan', inspections: 120, passed: 85, failed: 15, conditional: 20 },
    { month: 'Feb', inspections: 135, passed: 95, failed: 18, conditional: 22 },
    { month: 'Mar', inspections: 148, passed: 102, failed: 20, conditional: 26 },
    { month: 'Apr', inspections: 162, passed: 118, failed: 19, conditional: 25 },
    { month: 'May', inspections: 156, passed: 112, failed: 22, conditional: 22 },
    { month: 'Jun', inspections: 171, passed: 125, failed: 18, conditional: 28 },
  ];

  const establishmentTypes = [
    { name: 'Restaurants', value: 45, color: '#4ADE80' },
    { name: 'Delis/Markets', value: 25, color: '#FACC15' },
    { name: 'Cafeterias', value: 15, color: '#EF4444' },
    { name: 'Food Trucks', value: 10, color: '#60A5FA' },
    { name: 'Others', value: 5, color: '#A855F7' },
  ];

  const inspectorPerformance = [
    { name: 'Sarah Johnson', inspections: 45, avgScore: 88, efficiency: 95 },
    { name: 'Michael Chen', inspections: 42, avgScore: 85, efficiency: 92 },
    { name: 'Emma Rodriguez', inspections: 38, avgScore: 91, efficiency: 88 },
    { name: 'David Park', inspections: 35, avgScore: 82, efficiency: 85 },
    { name: 'Lisa Wang', inspections: 33, avgScore: 89, efficiency: 90 },
  ];

  const complianceRate = [
    { region: 'Downtown', rate: 92, inspections: 45 },
    { region: 'Midtown', rate: 85, inspections: 38 },
    { region: 'Uptown', rate: 88, inspections: 42 },
    { region: 'Eastside', rate: 79, inspections: 35 },
    { region: 'Westside', rate: 91, inspections: 40 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Analytics Dashboard</h1>
          <p className="text-muted-foreground">
            Comprehensive insights into inspection performance and trends
          </p>
        </div>
        <div className="flex gap-2">
          <Select defaultValue="30d">
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="gap-2">
            <Filter className="h-4 w-4" />
            Filters
          </Button>
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Inspections</p>
                <p className="text-2xl font-bold">1,247</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="h-3 w-3 text-green-400" />
                  <span className="text-xs text-green-400">+12% vs last month</span>
                </div>
              </div>
              <Building2 className="h-8 w-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Compliance Rate</p>
                <p className="text-2xl font-bold text-green-400">87%</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="h-3 w-3 text-green-400" />
                  <span className="text-xs text-green-400">+3% vs last month</span>
                </div>
              </div>
              <CheckCircle className="h-8 w-8 text-green-400" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Violations</p>
                <p className="text-2xl font-bold text-red-400">156</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingDown className="h-3 w-3 text-green-400" />
                  <span className="text-xs text-green-400">-8% vs last month</span>
                </div>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-400" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Response Time</p>
                <p className="text-2xl font-bold">2.3h</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingDown className="h-3 w-3 text-green-400" />
                  <span className="text-xs text-green-400">-15min vs last month</span>
                </div>
              </div>
              <Calendar className="h-8 w-8 text-amber-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Analytics Content */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="violations">Violations</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="regions">Regions</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Inspections Trend */}
            <Card>
              <CardHeader>
                <CardTitle>Inspection Trends</CardTitle>
                <CardDescription>Monthly inspection volume and outcomes</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={inspectionsTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2C2F36" />
                    <XAxis dataKey="month" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#2C2F36', 
                        border: '1px solid #4ADE80', 
                        borderRadius: '8px' 
                      }} 
                    />
                    <Legend />
                    <Area 
                      type="monotone" 
                      dataKey="inspections" 
                      stackId="1" 
                      stroke="#4ADE80" 
                      fill="#4ADE80" 
                      fillOpacity={0.1} 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="passed" 
                      stackId="2" 
                      stroke="#4ADE80" 
                      fill="#4ADE80" 
                      fillOpacity={0.8} 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="conditional" 
                      stackId="2" 
                      stroke="#FACC15" 
                      fill="#FACC15" 
                      fillOpacity={0.8} 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="failed" 
                      stackId="2" 
                      stroke="#EF4444" 
                      fill="#EF4444" 
                      fillOpacity={0.8} 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Establishment Types */}
            <Card>
              <CardHeader>
                <CardTitle>Establishment Types</CardTitle>
                <CardDescription>Distribution of inspected establishments</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={establishmentTypes}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      {establishmentTypes.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#2C2F36', 
                        border: '1px solid #4ADE80', 
                        borderRadius: '8px' 
                      }} 
                    />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="violations" className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Violations by Category */}
            <Card>
              <CardHeader>
                <CardTitle>Violations by Category</CardTitle>
                <CardDescription>Most common violation types</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={violationsByCategory}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2C2F36" />
                    <XAxis 
                      dataKey="category" 
                      stroke="#9CA3AF" 
                      tick={{ fontSize: 12 }}
                      angle={-45}
                      textAnchor="end"
                      height={80}
                    />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#2C2F36', 
                        border: '1px solid #4ADE80', 
                        borderRadius: '8px' 
                      }} 
                    />
                    <Bar dataKey="violations" fill="#EF4444" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Violation Categories List */}
            <Card>
              <CardHeader>
                <CardTitle>Category Details</CardTitle>
                <CardDescription>Violation trends by category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {violationsByCategory.map((category, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted/10 rounded-lg border">
                      <div className="space-y-1">
                        <h4 className="font-medium">{category.category}</h4>
                        <p className="text-sm text-muted-foreground">{category.violations} violations</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {category.trend === 'up' && <TrendingUp className="h-4 w-4 text-red-400" />}
                        {category.trend === 'down' && <TrendingDown className="h-4 w-4 text-green-400" />}
                        {category.trend === 'stable' && <div className="h-4 w-4 border-t-2 border-amber-400" />}
                        <Badge variant={category.trend === 'down' ? 'default' : 'destructive'}>
                          {category.trend === 'up' ? 'Increasing' : category.trend === 'down' ? 'Decreasing' : 'Stable'}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Inspector Performance</CardTitle>
              <CardDescription>Performance metrics by inspector</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {inspectorPerformance.map((inspector, index) => (
                  <div key={index} className="p-4 bg-muted/10 rounded-lg border">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium">{inspector.name}</h4>
                      <Badge variant="outline">{inspector.inspections} inspections</Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Average Score</p>
                        <p className="text-lg font-semibold">{inspector.avgScore}/100</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Efficiency</p>
                        <div className="flex items-center gap-2">
                          <p className="text-lg font-semibold">{inspector.efficiency}%</p>
                          {inspector.efficiency >= 90 && <TrendingUp className="h-4 w-4 text-green-400" />}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="regions" className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Regional Compliance */}
            <Card>
              <CardHeader>
                <CardTitle>Regional Compliance Rates</CardTitle>
                <CardDescription>Compliance rates by region</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={complianceRate}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2C2F36" />
                    <XAxis dataKey="region" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" domain={[0, 100]} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#2C2F36', 
                        border: '1px solid #4ADE80', 
                        borderRadius: '8px' 
                      }} 
                      formatter={(value) => [`${value}%`, 'Compliance Rate']}
                    />
                    <Bar dataKey="rate" fill="#4ADE80" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Regional Heat Map Placeholder */}
            <Card>
              <CardHeader>
                <CardTitle>Regional Heat Map</CardTitle>
                <CardDescription>Visual representation of inspection activity</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-muted/20 rounded-lg border-2 border-dashed border-border flex items-center justify-center">
                  <div className="text-center space-y-2">
                    <Building2 className="h-8 w-8 text-muted-foreground mx-auto" />
                    <p className="text-sm text-muted-foreground">Interactive heat map would appear here</p>
                    <Badge variant="outline">Geographic Visualization</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}