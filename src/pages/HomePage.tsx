import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from '@tanstack/react-router';
import { Code2, Database, TestTube, Clock, Award, Users, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();

  const courses = [
    {
      id: 'java_full_stack',
      title: 'Java Full Stack Development',
      description: 'Master Java, Spring Framework, and modern web technologies',
      duration: '6 months',
      image: '/assets/generated/java-course.dim_400x300.jpg',
      icon: Code2,
      color: 'text-chart-1',
    },
    {
      id: 'python_full_stack',
      title: 'Python Full Stack Development',
      description: 'Learn Python, Django, and full stack web development',
      duration: '6 months',
      image: '/assets/generated/python-course.dim_400x300.jpg',
      icon: Database,
      color: 'text-chart-2',
    },
    {
      id: 'software_testing',
      title: 'Software Testing',
      description: 'Comprehensive training in manual and automated testing',
      duration: '3 months',
      image: '/assets/generated/testing-course.dim_400x300.jpg',
      icon: TestTube,
      color: 'text-chart-3',
    },
  ];

  const features = [
    {
      icon: Users,
      title: 'Expert Instructors',
      description: 'Learn from industry professionals with years of real-world experience',
    },
    {
      icon: Award,
      title: 'Industry Certification',
      description: 'Earn recognized certifications that boost your career prospects',
    },
    {
      icon: Clock,
      title: 'Flexible Learning',
      description: 'Study at your own pace with our interactive online platform',
    },
  ];

  const stats = [
    { value: '500+', label: 'Students Trained' },
    { value: '95%', label: 'Job Placement Rate' },
    { value: '3', label: 'Specialized Courses' },
    { value: '10+', label: 'Expert Instructors' },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10">
        <div className="container py-16 md:py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge variant="secondary" className="w-fit">
                🎓 Online Training Institute
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                Transform Your Career with{' '}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Industry-Ready Skills
                </span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl">
                Master Java, Python, and Software Testing with our comprehensive online training programs. 
                Learn from experts and build real-world projects.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" onClick={() => navigate({ to: '/courses' })}>
                  Explore Courses
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button size="lg" variant="outline" onClick={() => navigate({ to: '/contact' })}>
                  Contact Us
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="/assets/generated/hero-training.dim_1200x600.jpg"
                alt="Online Training"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y bg-muted/50">
        <div className="container py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center space-y-2">
                <div className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="container py-16 md:py-24">
        <div className="text-center space-y-4 mb-12">
          <Badge variant="secondary" className="w-fit mx-auto">Our Programs</Badge>
          <h2 className="text-3xl md:text-4xl font-bold">Popular Training Courses</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Choose from our specialized programs designed to make you job-ready in the tech industry
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => {
            const Icon = course.icon;
            return (
              <Card key={course.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group" onClick={() => navigate({ to: `/courses/${course.id}` })}>
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-background/90 backdrop-blur">
                      <Clock className="h-3 w-3 mr-1" />
                      {course.duration}
                    </Badge>
                  </div>
                </div>
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className={`h-5 w-5 ${course.color}`} />
                    <CardTitle className="text-xl">{course.title}</CardTitle>
                  </div>
                  <CardDescription>{course.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="ghost" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-muted/50 py-16 md:py-24">
        <div className="container">
          <div className="text-center space-y-4 mb-12">
            <Badge variant="secondary" className="w-fit mx-auto">Why Choose Us</Badge>
            <h2 className="text-3xl md:text-4xl font-bold">Learn with the Best</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="text-center">
                  <CardHeader>
                    <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container py-16 md:py-24">
        <Card className="bg-gradient-to-br from-primary to-accent text-primary-foreground">
          <CardContent className="p-8 md:p-12 text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Ready to Start Your Journey?</h2>
            <p className="text-lg opacity-90 max-w-2xl mx-auto">
              Join hundreds of successful students who have transformed their careers with our training programs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" onClick={() => navigate({ to: '/courses' })}>
                View All Courses
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" onClick={() => navigate({ to: '/contact' })}>
                Contact Us Today
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
