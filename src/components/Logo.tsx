import { Shield, Check } from 'lucide-react';

interface LogoProps {
  variant?: 'horizontal' | 'stacked' | 'icon-only';
  className?: string;
}

export function Logo({ variant = 'horizontal', className = '' }: LogoProps) {
  if (variant === 'icon-only') {
    return (
      <div className={`relative inline-flex items-center justify-center ${className}`}>
        <Shield className="h-8 w-8 text-primary" />
        <Check className="h-4 w-4 text-primary absolute" />
      </div>
    );
  }

  if (variant === 'stacked') {
    return (
      <div className={`flex flex-col items-center gap-2 ${className}`}>
        <div className="relative inline-flex items-center justify-center">
          <Shield className="h-8 w-8 text-primary" />
          <Check className="h-4 w-4 text-primary absolute" />
        </div>
        <span className="font-bold text-xl text-foreground">InspectPro</span>
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="relative inline-flex items-center justify-center">
        <Shield className="h-8 w-8 text-primary" />
        <Check className="h-4 w-4 text-primary absolute" />
      </div>
      <span className="font-bold text-xl text-foreground">InspectPro</span>
    </div>
  );
}