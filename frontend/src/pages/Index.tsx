import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Eye, Shield, Clock, Zap, Car, Monitor, User } from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 to-accent/5 py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text Content */}
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight">
                Alert Drive AI
              </h1>
              <p className="text-xl text-muted-foreground">
                Real-time drowsiness detection using computer vision and webcam technology
              </p>
              <p className="text-muted-foreground">
                A comprehensive AI-powered system that monitors driver alertness through eye tracking,
                blink rate analysis, and facial landmark detection to prevent accidents caused by drowsiness.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/dashboard">
                  <Button size="lg" className="font-semibold">
                    Start Detection
                  </Button>
                </Link>
                <Link to="/project">
                  <Button size="lg" variant="outline" className="font-semibold">
                    View Project Details
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right: Mock Webcam Preview */}
            <Card className="p-6 space-y-4">
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10" />
                <Eye className="w-20 h-20 text-primary/30" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-success-light p-3 rounded-lg">
                  <p className="text-xs text-muted-foreground">EAR</p>
                  <p className="text-lg font-bold text-foreground">0.28</p>
                </div>
                <div className="bg-success-light p-3 rounded-lg">
                  <p className="text-xs text-muted-foreground">Blink Rate</p>
                  <p className="text-lg font-bold text-foreground">15 bpm</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Problem Overview */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              The Problem
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Drowsiness is a silent killer on roads and in workplaces
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 space-y-4">
              <div className="w-12 h-12 bg-danger/10 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-danger" />
              </div>
              <h3 className="font-semibold text-lg text-foreground">Road Safety Crisis</h3>
              <p className="text-muted-foreground">
                Drowsiness is a major cause of road accidents, leading to thousands of fatalities
                and injuries worldwide every year.
              </p>
            </Card>

            <Card className="p-6 space-y-4">
              <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-warning" />
              </div>
              <h3 className="font-semibold text-lg text-foreground">Costly Solutions</h3>
              <p className="text-muted-foreground">
                Existing solutions rely on expensive wearable devices or intrusive hardware that
                are not practical for everyday use.
              </p>
            </Card>

            <Card className="p-6 space-y-4">
              <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-success" />
              </div>
              <h3 className="font-semibold text-lg text-foreground">Our Solution</h3>
              <p className="text-muted-foreground">
                A non-intrusive, vision-based system using a standard webcam and advanced computer
                vision algorithms to detect drowsiness in real-time.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Use Cases
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Versatile applications across multiple domains
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 space-y-4 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Car className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg text-foreground">Driver Monitoring</h3>
              <p className="text-muted-foreground">
                Real-time drowsiness detection for drivers to prevent accidents on highways and
                long-distance journeys.
              </p>
            </Card>

            <Card className="p-6 space-y-4 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Monitor className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg text-foreground">Workplace Safety</h3>
              <p className="text-muted-foreground">
                Monitor machine operators and workers in industrial settings to prevent
                fatigue-related accidents.
              </p>
            </Card>

            <Card className="p-6 space-y-4 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <User className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg text-foreground">Personal Alertness</h3>
              <p className="text-muted-foreground">
                Track alertness during long computer sessions, studying, or any prolonged focused
                activity.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Key Features
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Advanced technology for reliable drowsiness detection
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Real-time Monitoring',
                description: 'Continuous webcam-based surveillance with instant feedback',
              },
              {
                title: 'Eye Aspect Ratio (EAR)',
                description: 'Precise measurement of eye openness using facial landmarks',
              },
              {
                title: 'Blink Rate Analysis',
                description: 'Track blinks per minute to identify fatigue patterns',
              },
              {
                title: 'Eye Closure Duration',
                description: 'Monitor how long eyes remain closed to detect microsleep',
              },
              {
                title: 'Audio/Visual Alerts',
                description: 'Immediate notifications when drowsiness is detected',
              },
              {
                title: 'Analytics Dashboard',
                description: 'Historical data tracking and detailed session reports',
              },
            ].map((feature, index) => (
              <Card key={index} className="p-6 space-y-2">
                <h3 className="font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Experience the power of AI-driven drowsiness detection. Start monitoring your alertness
            in real-time.
          </p>
          <Link to="/dashboard">
            <Button size="lg" variant="secondary" className="font-semibold">
              Launch Dashboard
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Index;
