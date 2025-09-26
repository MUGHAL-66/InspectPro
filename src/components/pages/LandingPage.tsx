import { Logo } from '../Logo';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { 
  MapPin, 
  Database, 
  Clock, 
  Shield, 
  CheckCircle, 
  Star,
  ArrowRight,
  Users,
  Globe,
  Zap,
  Award,
  TrendingUp,
  Smartphone,
  Lock,
  BarChart3,
  Play
} from 'lucide-react';
import { useState, useEffect } from 'react';

interface LandingPageProps {
  onNavigate: (page: string) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setStatsVisible(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const features = [
    {
      icon: Database,
      title: 'Real-Time Data Sync',
      description: 'Instant synchronization across all devices with cloud-based architecture. Never lose inspection data again.',
      gradient: 'from-blue-500/20 to-cyan-500/20',
      iconColor: 'text-blue-400',
    },
    {
      icon: MapPin,
      title: 'Smart GPS Integration',
      description: 'Location-aware forms that adapt to your inspection site. Automatic venue detection and mapping.',
      gradient: 'from-green-500/20 to-emerald-500/20',
      iconColor: 'text-green-400',
    },
    {
      icon: Clock,
      title: 'Lightning Fast Reports',
      description: 'Generate professional, compliance-ready reports in seconds. Export to PDF, Excel, or send directly.',
      gradient: 'from-purple-500/20 to-pink-500/20',
      iconColor: 'text-purple-400',
    },
  ];

  const advancedFeatures = [
    {
      icon: Smartphone,
      title: 'Mobile-First Design',
      description: 'Optimized for tablets and smartphones with offline capabilities.',
    },
    {
      icon: Lock,
      title: 'Enterprise Security',
      description: 'Bank-level encryption and compliance with government standards.',
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'AI-powered insights and predictive violation detection.',
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Real-time collaboration with role-based access controls.',
    },
  ];

  const stats = [
    { value: '50,000+', label: 'Inspections Completed', icon: CheckCircle },
    { value: '1,200+', label: 'Active Inspectors', icon: Users },
    { value: '98.7%', label: 'Compliance Rate', icon: TrendingUp },
    { value: '200+', label: 'Cities Served', icon: Globe },
  ];

  const testimonials = [
    {
      quote: "InspectPro has revolutionized our inspection process. The mobile interface is incredibly intuitive, and the real-time reporting has improved our efficiency by 300%.",
      author: "Sarah Johnson",
      role: "Lead Health Inspector",
      company: "City Health Department",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108755-2616b612ad7b?w=150&h=150&fit=crop&crop=face",
    },
    {
      quote: "The analytics dashboard provides insights we never had before. We can now identify trends and prevent issues proactively, leading to better public health outcomes.",
      author: "Dr. Michael Chen",
      role: "Food Safety Director",
      company: "Regional Restaurant Chain",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    },
    {
      quote: "Field-friendly design that actually works outdoors. The high-contrast interface is perfect for bright sunlight, and our inspection efficiency has increased by 40%.",
      author: "Emma Rodriguez",
      role: "Senior Inspector",
      company: "State Agriculture Department",
      rating: 5,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    },
  ];

  const pricingPlans = [
    {
      name: 'Starter',
      price: '$29',
      period: '/month',
      description: 'Perfect for small inspection teams',
      features: [
        'Up to 5 inspectors',
        'Basic reporting',
        'Mobile app access',
        'Email support',
        'Cloud storage (10GB)',
      ],
      popular: false,
    },
    {
      name: 'Professional',
      price: '$79',
      period: '/month',
      description: 'Ideal for growing organizations',
      features: [
        'Up to 25 inspectors',
        'Advanced analytics',
        'Custom templates',
        'Priority support',
        'Cloud storage (100GB)',
        'API access',
        'Team collaboration',
      ],
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      description: 'For large-scale deployments',
      features: [
        'Unlimited inspectors',
        'White-label solution',
        'On-premise deployment',
        '24/7 dedicated support',
        'Unlimited storage',
        'Custom integrations',
        'Advanced security',
        'Training & onboarding',
      ],
      popular: false,
    },
  ];

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Header */}
      <header className="relative z-50 border-b border-border/50 backdrop-blur-sm bg-background/80">
        <div className="max-w-7xl mx-auto flex items-center justify-between p-6 lg:px-12">
          <Logo />
          <div className="flex gap-4 items-center">
            <Button variant="ghost" onClick={() => onNavigate('login')} className="hidden sm:flex">
              Inspector Login
            </Button>
            <Button onClick={() => onNavigate('login')} className="gap-2">
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="relative">
        {/* Hero Section */}
        <section className="relative px-6 lg:px-12 py-20 lg:py-32 overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 w-fit animate-pulse">
                    <Shield className="h-3 w-3 mr-2" />
                    Trusted by 200+ Government Agencies
                  </Badge>
                  <h1 className="text-4xl lg:text-7xl font-bold leading-tight">
                    Smart Food Safety,{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-400">
                      Anywhere
                    </span>
                  </h1>
                  <p className="text-xl lg:text-2xl text-muted-foreground max-w-2xl leading-relaxed">
                    Revolutionary inspection platform powered by AI and designed for field professionals. 
                    Transform your food safety operations with real-time insights and seamless compliance reporting.
                  </p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="text-lg px-8 py-6 bg-gradient-to-r from-primary to-green-500 hover:from-primary/80 hover:to-green-500/80 transition-all duration-300 transform hover:scale-105" onClick={() => onNavigate('login')}>
                    Start Free Trial
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                  <Button variant="outline" size="lg" className="text-lg px-8 py-6 group">
                    <Play className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" />
                    Watch Demo
                  </Button>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8">
                  {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                      <div key={index} className="text-center space-y-2">
                        <div className={`text-2xl lg:text-3xl font-bold text-primary transition-all duration-1000 ${statsVisible ? 'opacity-100 transform-none' : 'opacity-0 transform translate-y-4'}`}>
                          {stat.value}
                        </div>
                        <div className="text-sm text-muted-foreground flex items-center justify-center gap-1">
                          <Icon className="h-3 w-3" />
                          {stat.label}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-amber-500/20 to-blue-500/20 rounded-3xl blur-3xl animate-pulse"></div>
                <div className="relative group">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1748609160056-7b95f30041f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkYXNoYm9hcmQlMjBhbmFseXRpY3N8ZW58MXx8fHwxNzU4NDYyNzM2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="InspectPro Dashboard Analytics"
                    className="relative rounded-3xl shadow-2xl w-full h-auto group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-background/60 to-transparent"></div>
                  
                  {/* Floating Elements */}
                  <div className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm rounded-lg p-3 animate-bounce">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-sm font-medium">Live Sync</span>
                    </div>
                  </div>
                  
                  <div className="absolute bottom-4 left-4 bg-card/90 backdrop-blur-sm rounded-lg p-3">
                    <div className="text-sm">
                      <div className="font-medium text-primary">98.7% Compliance</div>
                      <div className="text-muted-foreground">This Month</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="relative px-6 lg:px-12 py-20 bg-gradient-to-b from-background to-card/20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-6 mb-16">
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                <Award className="h-3 w-3 mr-2" />
                Industry Leading Features
              </Badge>
              <h2 className="text-3xl lg:text-5xl font-bold">
                Everything you need for{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-400">
                  flawless inspections
                </span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Cutting-edge technology meets intuitive design. Built for professionals who demand reliability, 
                speed, and accuracy in every inspection.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-20">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <Card key={index} className={`relative overflow-hidden bg-gradient-to-br ${feature.gradient} border-border/50 hover:scale-105 transition-all duration-300 group`}>
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent to-background/5"></div>
                    <CardContent className="relative p-8 text-center space-y-6">
                      <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-background/50 backdrop-blur-sm ${feature.iconColor} group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="h-10 w-10" />
                      </div>
                      <div className="space-y-3">
                        <h3 className="text-2xl font-bold">{feature.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                      </div>
                      <div className="pt-4">
                        <Button variant="ghost" className="group-hover:bg-primary/10 transition-colors">
                          Learn More
                          <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Advanced Features Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {advancedFeatures.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="group p-6 rounded-xl border border-border/50 bg-card/30 backdrop-blur-sm hover:bg-card/50 transition-all duration-300">
                    <Icon className="h-8 w-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
                    <h4 className="font-semibold mb-2">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Enhanced Testimonials Section */}
        <section className="relative px-6 lg:px-12 py-20 bg-gradient-to-b from-card/20 to-background">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <Badge variant="outline" className="bg-amber-500/10 text-amber-400 border-amber-500/20 mb-6">
                <Star className="h-3 w-3 mr-2" />
                Customer Success Stories
              </Badge>
              <h2 className="text-3xl lg:text-5xl font-bold mb-6">
                Trusted by inspection teams{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-400">
                  worldwide
                </span>
              </h2>
            </div>

            <div className="relative">
              <Card className="bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-sm border-border/50 overflow-hidden">
                <CardContent className="p-8 lg:p-12">
                  <div className="grid lg:grid-cols-3 gap-8 items-center">
                    <div className="lg:col-span-2 space-y-6">
                      <div className="flex gap-1 mb-4">
                        {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <blockquote className="text-xl lg:text-2xl font-medium leading-relaxed">
                        "{testimonials[currentTestimonial].quote}"
                      </blockquote>
                      <div className="flex items-center gap-4">
                        <ImageWithFallback
                          src={testimonials[currentTestimonial].image}
                          alt={testimonials[currentTestimonial].author}
                          className="w-14 h-14 rounded-full object-cover border-2 border-primary/20"
                        />
                        <div>
                          <div className="font-bold text-lg">{testimonials[currentTestimonial].author}</div>
                          <div className="text-muted-foreground">
                            {testimonials[currentTestimonial].role} • {testimonials[currentTestimonial].company}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="relative">
                      <ImageWithFallback
                        src="https://images.unsplash.com/photo-1603202662706-62ead3176b8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0ZWFtJTIwYnVzaW5lc3N8ZW58MXx8fHwxNzU4NDM4MTY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                        alt="Professional team"
                        className="rounded-xl shadow-lg w-full h-64 object-cover"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="flex justify-center gap-2 mt-8">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentTestimonial ? 'bg-primary scale-125' : 'bg-muted hover:bg-muted-foreground'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="relative px-6 lg:px-12 py-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-6 mb-16">
              <Badge variant="outline" className="bg-blue-500/10 text-blue-400 border-blue-500/20">
                <Zap className="h-3 w-3 mr-2" />
                Simple, Transparent Pricing
              </Badge>
              <h2 className="text-3xl lg:text-5xl font-bold">
                Choose the perfect plan for{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">
                  your team
                </span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Start with our free trial. Scale as you grow. Enterprise solutions for large organizations.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {pricingPlans.map((plan, index) => (
                <Card key={index} className={`relative overflow-hidden ${plan.popular ? 'border-primary/50 bg-gradient-to-b from-primary/5 to-transparent scale-105' : 'border-border/50'} hover:scale-105 transition-all duration-300`}>
                  {plan.popular && (
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                      <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
                    </div>
                  )}
                  <CardContent className="p-8 space-y-6">
                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold">{plan.name}</h3>
                      <p className="text-muted-foreground">{plan.description}</p>
                    </div>
                    <div className="flex items-baseline">
                      <span className="text-4xl font-bold">{plan.price}</span>
                      <span className="text-muted-foreground ml-1">{plan.period}</span>
                    </div>
                    <ul className="space-y-3">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center gap-3">
                          <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button 
                      className={`w-full ${plan.popular ? 'bg-primary hover:bg-primary/80' : ''}`}
                      variant={plan.popular ? 'default' : 'outline'}
                      onClick={() => onNavigate('login')}
                    >
                      {plan.name === 'Enterprise' ? 'Contact Sales' : 'Start Free Trial'}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative px-6 lg:px-12 py-20 bg-gradient-to-r from-primary/10 via-amber-500/10 to-blue-500/10">
          <div className="absolute inset-0 bg-gradient-to-r from-background/50 to-background/50"></div>
          <div className="relative max-w-4xl mx-auto text-center space-y-8">
            <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
              <Globe className="h-3 w-3 mr-2" />
              Join 50,000+ Inspections Completed
            </Badge>
            <h2 className="text-3xl lg:text-5xl font-bold leading-tight">
              Ready to revolutionize your{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-400">
                inspection process?
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Join thousands of inspectors who trust InspectPro for their daily operations. 
              Start your free trial today and experience the future of food safety inspections.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="text-lg px-8 py-6 bg-gradient-to-r from-primary to-green-500 hover:from-primary/80 hover:to-green-500/80 transition-all duration-300 transform hover:scale-105" 
                onClick={() => onNavigate('login')}
              >
                Start Free Trial
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 py-6">
                Schedule Demo
              </Button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="relative px-6 lg:px-12 py-12 border-t border-border/50 bg-card/20 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-4 gap-8 mb-8">
              <div className="space-y-4">
                <Logo />
                <p className="text-muted-foreground">
                  Revolutionizing food safety inspections with AI-powered technology and intuitive design.
                </p>
                <div className="flex gap-4">
                  {/* Social media icons could go here */}
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Product</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="#" className="hover:text-foreground transition-colors">Features</a></li>
                  <li><a href="#" className="hover:text-foreground transition-colors">Pricing</a></li>
                  <li><a href="#" className="hover:text-foreground transition-colors">Security</a></li>
                  <li><a href="#" className="hover:text-foreground transition-colors">Integrations</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Company</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="#" className="hover:text-foreground transition-colors">About Us</a></li>
                  <li><a href="#" className="hover:text-foreground transition-colors">Careers</a></li>
                  <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
                  <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Support</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="#" className="hover:text-foreground transition-colors">Documentation</a></li>
                  <li><a href="#" className="hover:text-foreground transition-colors">Help Center</a></li>
                  <li><a href="#" className="hover:text-foreground transition-colors">Training</a></li>
                  <li><a href="#" className="hover:text-foreground transition-colors">Status</a></li>
                </ul>
              </div>
            </div>
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-8 border-t border-border/50">
              <div className="flex gap-6 text-sm text-muted-foreground">
                <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-foreground transition-colors">Cookie Policy</a>
              </div>
              <p className="text-sm text-muted-foreground">
                © 2024 InspectPro. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}