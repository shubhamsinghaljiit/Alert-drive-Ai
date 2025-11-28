import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { DetectionSettings } from '@/types/detection';
import { Settings as SettingsIcon, Save, RotateCcw } from 'lucide-react';

const Settings = () => {
  const { toast } = useToast();
  const [settings, setSettings] = useState<DetectionSettings>({
    earThreshold: 0.25,
    minEyeClosureDuration: 2,
    minBlinkRate: 10,
    audioAlertEnabled: true,
    visualAlertEnabled: true,
    backendApiUrl: 'http://localhost:5000',
  });

  const handleSave = () => {
    // TODO: Save settings to local storage or backend
    toast({
      title: 'Settings Saved',
      description: 'Your detection settings have been updated successfully.',
    });
  };

  const handleReset = () => {
    setSettings({
      earThreshold: 0.25,
      minEyeClosureDuration: 2,
      minBlinkRate: 10,
      audioAlertEnabled: true,
      visualAlertEnabled: true,
      backendApiUrl: 'http://localhost:5000',
    });
    toast({
      title: 'Settings Reset',
      description: 'All settings have been reset to default values.',
    });
  };

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="container mx-auto px-4 max-w-3xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <SettingsIcon className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">Settings</h1>
          </div>
          <p className="text-muted-foreground">Configure detection parameters and preferences</p>
        </div>

        {/* Detection Parameters */}
        <Card className="p-6 mb-6">
          <h2 className="text-xl font-semibold text-foreground mb-4">Detection Parameters</h2>
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="ear-threshold">
                EAR Threshold
                <span className="text-muted-foreground text-sm ml-2">(Default: 0.25)</span>
              </Label>
              <Input
                id="ear-threshold"
                type="number"
                step="0.01"
                value={settings.earThreshold}
                onChange={(e) =>
                  setSettings({ ...settings, earThreshold: parseFloat(e.target.value) })
                }
              />
              <p className="text-sm text-muted-foreground">
                Lower values mean eyes are more closed. Typical range: 0.20 - 0.30
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="closure-duration">
                Minimum Eye Closure Duration (seconds)
                <span className="text-muted-foreground text-sm ml-2">(Default: 2s)</span>
              </Label>
              <Input
                id="closure-duration"
                type="number"
                step="0.5"
                value={settings.minEyeClosureDuration}
                onChange={(e) =>
                  setSettings({ ...settings, minEyeClosureDuration: parseFloat(e.target.value) })
                }
              />
              <p className="text-sm text-muted-foreground">
                Alert triggers if eyes remain closed for this duration or longer
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="blink-rate">
                Minimum Blink Rate (blinks per minute)
                <span className="text-muted-foreground text-sm ml-2">(Default: 10 bpm)</span>
              </Label>
              <Input
                id="blink-rate"
                type="number"
                value={settings.minBlinkRate}
                onChange={(e) =>
                  setSettings({ ...settings, minBlinkRate: parseInt(e.target.value) })
                }
              />
              <p className="text-sm text-muted-foreground">
                Alert if blink rate falls below this threshold. Normal range: 12-20 bpm
              </p>
            </div>
          </div>
        </Card>

        {/* Alert Preferences */}
        <Card className="p-6 mb-6">
          <h2 className="text-xl font-semibold text-foreground mb-4">Alert Preferences</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label htmlFor="audio-alert">Audio Alert</Label>
                <p className="text-sm text-muted-foreground">
                  Play sound when drowsiness is detected
                </p>
              </div>
              <Switch
                id="audio-alert"
                checked={settings.audioAlertEnabled}
                onCheckedChange={(checked) =>
                  setSettings({ ...settings, audioAlertEnabled: checked })
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label htmlFor="visual-alert">Visual Alert</Label>
                <p className="text-sm text-muted-foreground">
                  Show on-screen popup when drowsiness is detected
                </p>
              </div>
              <Switch
                id="visual-alert"
                checked={settings.visualAlertEnabled}
                onCheckedChange={(checked) =>
                  setSettings({ ...settings, visualAlertEnabled: checked })
                }
              />
            </div>
          </div>
        </Card>

        {/* Backend Configuration */}
        <Card className="p-6 mb-6">
          <h2 className="text-xl font-semibold text-foreground mb-4">Backend Configuration</h2>
          <div className="space-y-2">
            <Label htmlFor="api-url">Backend API Base URL</Label>
            <Input
              id="api-url"
              type="url"
              placeholder="http://localhost:5000"
              value={settings.backendApiUrl}
              onChange={(e) => setSettings({ ...settings, backendApiUrl: e.target.value })}
            />
            <p className="text-sm text-muted-foreground">
              URL of the Python backend server for OpenCV processing (for future integration)
            </p>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <Button onClick={handleSave} className="flex-1">
            <Save className="w-4 h-4 mr-2" />
            Save Settings
          </Button>
          <Button onClick={handleReset} variant="outline">
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset to Defaults
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
