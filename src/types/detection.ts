export interface DetectionMetrics {
  ear: number;
  blinkRate: number;
  eyeClosureDuration: number;
  drowsinessScore: number;
  status: 'alert' | 'slightly-drowsy' | 'drowsy';
}

export interface DrowsinessEvent {
  id: string;
  timestamp: Date;
  type: string;
  severity: 'low' | 'medium' | 'high';
  details: string;
}

export interface SessionSummary {
  id: string;
  name: string;
  date: Date;
  duration: number; // in minutes
  averageEAR: number;
  averageBlinks: number;
  alertsTriggered: number;
  status: 'alert' | 'slightly-drowsy' | 'drowsy';
}

export interface DetectionSettings {
  earThreshold: number;
  minEyeClosureDuration: number;
  minBlinkRate: number;
  audioAlertEnabled: boolean;
  visualAlertEnabled: boolean;
  backendApiUrl: string;
}
