import { Card } from '@/components/ui/card';
import TimelineStep from '@/components/TimelineStep';
import { BookOpen, Target, Lightbulb, Calendar } from 'lucide-react';

const ProjectDetails = () => {
  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">Project Documentation</h1>
          <p className="text-xl text-muted-foreground">
            Alert Drive AI - Drowsiness Detection System
          </p>
        </div>

        {/* Problem Statement */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-primary/10 rounded-lg">
              <BookOpen className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-3xl font-bold text-foreground">Problem Statement</h2>
          </div>
          <Card className="p-6">
            <p className="text-muted-foreground leading-relaxed">
              Drowsiness and fatigue are significant contributors to road accidents, workplace
              incidents, and reduced productivity. Traditional monitoring systems rely on intrusive
              wearable devices or expensive hardware sensors that are impractical for everyday use.
              There is a critical need for a non-intrusive, cost-effective solution that can detect
              drowsiness in real-time using readily available technology. This project addresses
              this gap by developing a vision-based drowsiness detection system using a standard
              webcam and advanced computer vision algorithms, providing an accessible and practical
              solution for driver safety, workplace monitoring, and personal alertness tracking.
            </p>
          </Card>
        </section>

        {/* Objectives */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-primary/10 rounded-lg">
              <Target className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-3xl font-bold text-foreground">Objectives</h2>
          </div>
          <Card className="p-6">
            <ul className="space-y-3">
              {[
                'Develop a vision-based drowsiness monitoring system using a standard webcam',
                'Implement facial landmark detection to identify key facial features, particularly eyes',
                'Compute Eye Aspect Ratio (EAR) for precise measurement of eye openness',
                'Perform real-time blink rate analysis and eye closure duration monitoring',
                'Design and implement an alert mechanism (audio/visual) to notify users of drowsiness',
                'Ensure system reliability and accuracy across different lighting conditions and user characteristics',
                'Demonstrate adaptability to real-world use cases including drivers, workplace operators, and individuals during prolonged computer sessions',
              ].map((objective, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-1">•</span>
                  <span className="text-muted-foreground">{objective}</span>
                </li>
              ))}
            </ul>
          </Card>
        </section>

        {/* Methodology */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-primary/10 rounded-lg">
              <Lightbulb className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-3xl font-bold text-foreground">Methodology Overview</h2>
          </div>

          <div className="space-y-4">
            <TimelineStep
              step={1}
              title="Video Capture"
              description="Initialize webcam using OpenCV to capture live video stream at 30 FPS. Handle camera permissions and stream management."
            />
            <TimelineStep
              step={2}
              title="Face Detection"
              description="Apply dlib's pre-trained face detector to locate faces in each frame. Extract facial region of interest for landmark detection."
            />
            <TimelineStep
              step={3}
              title="Facial Landmark Extraction"
              description="Use dlib's 68-point facial landmark predictor to identify key points around the eyes (points 37-48 for both eyes)."
            />
            <TimelineStep
              step={4}
              title="EAR Calculation"
              description="Compute Eye Aspect Ratio using the formula: EAR = (||p2-p6|| + ||p3-p5||) / (2||p1-p4||) where p1-p6 are eye landmark coordinates."
            />
            <TimelineStep
              step={5}
              title="Blink Detection & Rate Calculation"
              description="Detect blinks when EAR falls below threshold (typically 0.25) and count blinks per minute to calculate blink rate."
            />
            <TimelineStep
              step={6}
              title="Eye Closure Duration Monitoring"
              description="Track duration when eyes remain closed (EAR below threshold) to identify microsleep episodes and prolonged closures."
            />
            <TimelineStep
              step={7}
              title="Drowsiness Detection Logic"
              description="Combine EAR, blink rate, and closure duration metrics to compute overall drowsiness score. Trigger alerts based on configurable thresholds."
            />
            <TimelineStep
              step={8}
              title="Alert System & Visualization"
              description="Display real-time metrics on video feed, trigger audio alerts for drowsiness, and provide visual dashboard with charts and logs."
              isLast
            />
          </div>
        </section>

        {/* Importance */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-primary/10 rounded-lg">
              <Target className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-3xl font-bold text-foreground">
              Importance in Current Scenario
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 space-y-4">
              <h3 className="text-xl font-semibold text-foreground">Road Safety</h3>
              <p className="text-muted-foreground">
                Drowsy driving causes approximately 20% of fatal road accidents globally. Real-time
                detection can alert drivers before microsleep occurs, potentially saving thousands
                of lives annually.
              </p>
            </Card>

            <Card className="p-6 space-y-4">
              <h3 className="text-xl font-semibold text-foreground">Workplace Safety</h3>
              <p className="text-muted-foreground">
                Industrial accidents due to operator fatigue result in significant injuries and
                economic losses. Continuous monitoring ensures worker alertness in safety-critical
                environments.
              </p>
            </Card>

            <Card className="p-6 space-y-4">
              <h3 className="text-xl font-semibold text-foreground">Productivity Enhancement</h3>
              <p className="text-muted-foreground">
                Mental fatigue during prolonged computer use reduces productivity and increases
                errors. Alertness monitoring helps maintain optimal cognitive performance.
              </p>
            </Card>
          </div>
        </section>

        {/* Timeline */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-primary/10 rounded-lg">
              <Calendar className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-3xl font-bold text-foreground">Time Schedule & Deliverables</h2>
          </div>

          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="text-xl font-semibold text-foreground mb-4">
                Phase 1: Mid Viva (Weeks 1-6)
              </h3>
              <ul className="space-y-2">
                {[
                  'Literature survey and review of existing drowsiness detection techniques',
                  'Setup development environment (Python, OpenCV, dlib)',
                  'Implement basic facial landmark detection and EAR calculation',
                  'Develop prototype with simple blink detection',
                  'Create initial web-based user interface for visualization',
                  'Prepare mid-term presentation and documentation',
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-success font-bold mt-1">✓</span>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-6">
              <h3 className="text-xl font-semibold text-foreground mb-4">
                Phase 2: End Viva (Weeks 7-12)
              </h3>
              <ul className="space-y-2">
                {[
                  'Implement advanced drowsiness detection logic with multiple metrics',
                  'Develop audio and visual alert system',
                  'Create comprehensive analytics dashboard with historical data',
                  'Optimize performance and handle edge cases (lighting, pose variations)',
                  'Conduct extensive testing with multiple subjects',
                  'Enhance GUI with real-time charts and detailed session logs',
                  'Prepare final report, presentation, and demonstration video',
                  'Integration testing and bug fixes',
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-primary font-bold mt-1">○</span>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </section>

        {/* References */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">References</h2>
          <Card className="p-6">
            <div className="space-y-4">
              {[
                {
                  title: 'Real-Time Eye Blink Detection using Facial Landmarks',
                  authors: 'Soukupová, T., & Čech, J.',
                  publication: 'Computer Vision Winter Workshop, 2016',
                },
                {
                  title: 'Driver Drowsiness Detection based on Eye Closure',
                  authors: 'Chirra, V. R., Uyyala, S. R., & Kolli, V. K.',
                  publication: 'International Journal of Recent Technology and Engineering, 2019',
                },
                {
                  title: 'One millisecond face alignment with an ensemble of regression trees',
                  authors: 'Kazemi, V., & Sullivan, J.',
                  publication: 'IEEE Conference on Computer Vision and Pattern Recognition, 2014',
                },
                {
                  title: 'OpenCV: Open Source Computer Vision Library',
                  authors: 'Bradski, G.',
                  publication: 'Dr. Dobb\'s Journal of Software Tools, 2000',
                },
              ].map((ref, index) => (
                <Card key={index} className="p-4 bg-muted/50">
                  <p className="font-medium text-foreground">{ref.title}</p>
                  <p className="text-sm text-muted-foreground mt-1">{ref.authors}</p>
                  <p className="text-xs text-muted-foreground italic mt-1">{ref.publication}</p>
                </Card>
              ))}
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default ProjectDetails;
