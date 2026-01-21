import { Card } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';

interface TimelineStepProps {
  step: number;
  title: string;
  description: string;
  isLast?: boolean;
}

const TimelineStep = ({ step, title, description, isLast = false }: TimelineStepProps) => {
  return (
    <div className="flex gap-4">
      {/* Timeline line */}
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
          {step}
        </div>
        {!isLast && <div className="w-0.5 h-full bg-border mt-2" />}
      </div>

      {/* Content */}
      <Card className="flex-1 p-4 mb-6">
        <h3 className="font-semibold text-lg text-foreground mb-2">{title}</h3>
        <p className="text-muted-foreground">{description}</p>
      </Card>
    </div>
  );
};

export default TimelineStep;
