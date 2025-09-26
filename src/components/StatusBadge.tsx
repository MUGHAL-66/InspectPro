import { Badge } from './ui/badge';
import { CheckCircle, AlertTriangle, XCircle, Clock } from 'lucide-react';

interface StatusBadgeProps {
  status: 'passed' | 'conditional' | 'failed' | 'pending';
  className?: string;
}

export function StatusBadge({ status, className = '' }: StatusBadgeProps) {
  const configs = {
    passed: {
      icon: CheckCircle,
      label: 'Passed',
      className: 'bg-green-500/10 text-green-400 border-green-500/20 hover:bg-green-500/20',
    },
    conditional: {
      icon: AlertTriangle,
      label: 'Conditional',
      className: 'bg-amber-500/10 text-amber-400 border-amber-500/20 hover:bg-amber-500/20',
    },
    failed: {
      icon: XCircle,
      label: 'Failed',
      className: 'bg-red-500/10 text-red-400 border-red-500/20 hover:bg-red-500/20',
    },
    pending: {
      icon: Clock,
      label: 'Pending',
      className: 'bg-blue-500/10 text-blue-400 border-blue-500/20 hover:bg-blue-500/20',
    },
  };

  const config = configs[status];
  const Icon = config.icon;

  return (
    <Badge variant="outline" className={`${config.className} ${className}`}>
      <Icon className="h-3 w-3 mr-1" />
      {config.label}
    </Badge>
  );
}