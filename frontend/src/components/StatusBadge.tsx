import { Badge } from '@/components/ui/badge';

interface StatusBadgeProps {
  status: 'alert' | 'slightly-drowsy' | 'drowsy';
  size?: 'sm' | 'md' | 'lg';
}

const StatusBadge = ({ status, size = 'md' }: StatusBadgeProps) => {
  const getStatusConfig = () => {
    switch (status) {
      case 'alert':
        return {
          label: 'Alert',
          className: 'bg-success text-success-foreground hover:bg-success',
        };
      case 'slightly-drowsy':
        return {
          label: 'Slightly Drowsy',
          className: 'bg-warning text-warning-foreground hover:bg-warning',
        };
      case 'drowsy':
        return {
          label: 'Drowsy',
          className: 'bg-danger text-danger-foreground hover:bg-danger',
        };
    }
  };

  const config = getStatusConfig();
  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-1.5',
  };

  return (
    <Badge className={`${config.className} ${sizeClasses[size]} font-semibold`}>
      {config.label}
    </Badge>
  );
};

export default StatusBadge;
