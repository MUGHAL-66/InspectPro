import { useState } from 'react';
import { Logo } from '../Logo';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Badge } from '../ui/badge';
import { Shield, Eye, EyeOff, ArrowLeft } from 'lucide-react';

interface LoginPageProps {
  onNavigate: (page: string, userRole?: 'inspector' | 'admin') => void;
}

export function LoginPage({ onNavigate }: LoginPageProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState<'inspector' | 'admin'>('inspector');
  const [loginForm, setLoginForm] = useState({
    email: '',
    password: '',
    twoFactor: '',
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login - in real app this would make API call
    onNavigate('dashboard', selectedRole);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1E1F24] to-[#2C2F36] flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <Button
            variant="ghost"
            className="absolute top-6 left-6"
            onClick={() => onNavigate('landing')}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Button>
          <Logo variant="stacked" className="mx-auto" />
          <div className="space-y-2">
            <h1 className="text-2xl font-bold">Welcome back</h1>
            <p className="text-muted-foreground">Sign in to your InspectPro account</p>
          </div>
        </div>

        {/* Login Card */}
        <Card className="bg-card/80 backdrop-blur-sm border-border/50">
          <CardHeader className="space-y-4">
            <div className="flex justify-center">
              <Tabs value={selectedRole} onValueChange={(value) => setSelectedRole(value as 'inspector' | 'admin')} className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="inspector">Inspector</TabsTrigger>
                  <TabsTrigger value="admin">Admin</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
            <div className="flex justify-center">
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                <Shield className="h-3 w-3 mr-2" />
                Secure Login
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="inspector@healthdept.gov"
                  value={loginForm.email}
                  onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="twoFactor">Two-Factor Code (Optional)</Label>
                <Input
                  id="twoFactor"
                  type="text"
                  placeholder="Enter 6-digit code"
                  value={loginForm.twoFactor}
                  onChange={(e) => setLoginForm({ ...loginForm, twoFactor: e.target.value })}
                  maxLength={6}
                />
              </div>

              <div className="flex items-center justify-between">
                <Button variant="link" className="px-0 text-sm">
                  Forgot password?
                </Button>
              </div>

              <Button type="submit" className="w-full">
                Sign In as {selectedRole === 'inspector' ? 'Inspector' : 'Admin'}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                Need an account?{' '}
                <Button variant="link" className="px-0 text-sm">
                  Contact your administrator
                </Button>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Demo Credentials */}
        <Card className="bg-amber-500/5 border-amber-500/20">
          <CardContent className="p-4">
            <div className="text-center space-y-2">
              <h3 className="font-medium text-amber-400">Demo Credentials</h3>
              <div className="text-sm text-muted-foreground space-y-1">
                <p>Inspector: demo@inspector.com / password123</p>
                <p>Admin: demo@admin.com / password123</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}