import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useNavigate } from '@tanstack/react-router';
import { Code2, Database, TestTube, Clock, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function CoursesPage() {
  const navigate = useNavigate();

  const courses = [
    {
      id: 'java_full_stack',
      title: 'Java Full Stack Development',
      description: 'Comprehensive training covering Java programming, Spring Framework, RESTful APIs, and modern front-end technologies. Build enterprise-grade applications from scratch.',
      duration: '6 months',
      image: '/assets/generated/java-course.dim_400x300.jpg',
      icon: Code2,
      color: 'text-chart-1',
      highlights: ['Java Programming', 'Spring Framework', 'RESTful APIs', 'Database Management'],
    },
    {
      id: 'python_full_stack',
      title: 'Python Full Stack Development',
      description: 'Master full stack development with Python, Django framework, database management, and cloud deployment. Create scalable web applications.',
      duration: '6 months',
      image: '/assets/generated/python-course.dim_400x300.jpg',
      icon: Database,
      color: 'text-chart-2',
      highlights: ['Python Programming', 'Django Framework', 'API Development', 'Cloud Deployment'],
    },
    {
      id: 'software_testing',
      title: 'Software Testing',
      description: 'Comprehensive training in software testing methodologies, automated testing tools, test planning, and performance testing. Become a certified QA professional.',
      duration: '3 months',
      image: '/assets/generated/testing-course.dim_400x300.jpg',
      icon: TestTube,
      color: 'text-chart-3',
      highlights: ['Manual Testing', 'Automation Tools', 'Test Planning', 'Performance Testing'],
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-16 md:py-24">
        <div className="container text-center space-y-6">
          <Badge variant="secondary" className="w-fit mx-auto">Our Training Programs</Badge>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            Explore Our <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Courses</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Industry-relevant training programs designed to make you job-ready. Learn from experts and build real-world projects.
          </p>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="container py-16 md:py-24">
        <div className="space-y-12">
          {courses.map((course, index) => {
            const Icon = course.icon;
            const isEven = index % 2 === 0;
            
            return (
              <Card key={course.id} className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className={`grid md:grid-cols-2 gap-0 ${!isEven ? 'md:grid-flow-dense' : ''}`}>
                  <div className={`relative h-64 md:h-auto ${!isEven ? 'md:col-start-2' : ''}`}>
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-background/90 backdrop-blur">
                        <Clock className="h-3 w-3 mr-1" />
                        {course.duration}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="p-8 md:p-12 flex flex-col justify-center">
                    <div className="flex items-center gap-2 mb-4">
                      <Icon className={`h-6 w-6 ${course.color}`} />
                      <h2 className="text-2xl md:text-3xl font-bold">{course.title}</h2>
                    </div>
                    
                    <p className="text-muted-foreground mb-6">{course.description}</p>
                    
                    <div className="space-y-3 mb-6">
                      <h3 className="font-semibold text-sm">Key Topics:</h3>
                      <div className="grid grid-cols-2 gap-2">
                        {course.highlights.map((highlight, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm">
                            <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                            <span>{highlight}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <Button onClick={() => navigate({ to: `/courses/${course.id}` })} className="w-fit">
                      View Course Details
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-muted/50 py-16 md:py-24">
        <div className="container text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">Not Sure Which Course to Choose?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our team is here to help you find the perfect training program for your career goals
          </p>
          <Button size="lg" onClick={() => navigate({ to: '/contact' })}>
            Contact Us for Guidance
          </Button>
        </div>
      </section>
    </div>
  );
}
