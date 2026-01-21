import { useParams, useNavigate } from '@tanstack/react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useGetCourse } from '@/hooks/useQueries';
import { Clock, CheckCircle2, Award, ArrowLeft, BookOpen } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function CourseDetailPage() {
  const { courseId } = useParams({ from: '/courses/$courseId' });
  const navigate = useNavigate();
  const { data: course, isLoading, isError } = useGetCourse(courseId);

  const courseImages: Record<string, string> = {
    java_full_stack: '/assets/generated/java-course.dim_400x300.jpg',
    python_full_stack: '/assets/generated/python-course.dim_400x300.jpg',
    software_testing: '/assets/generated/testing-course.dim_400x300.jpg',
  };

  if (isLoading) {
    return (
      <div className="container py-16">
        <Skeleton className="h-12 w-64 mb-8" />
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <Skeleton className="h-64 w-full" />
            <Skeleton className="h-32 w-full" />
          </div>
          <Skeleton className="h-96 w-full" />
        </div>
      </div>
    );
  }

  if (isError || !course) {
    return (
      <div className="container py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Course Not Found</h1>
        <Button onClick={() => navigate({ to: '/courses' })}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Courses
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-12 md:py-16">
        <div className="container">
          <Button variant="ghost" onClick={() => navigate({ to: '/courses' })} className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Courses
          </Button>
          
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <Badge variant="secondary" className="w-fit">
                <Clock className="h-3 w-3 mr-1" />
                {course.duration}
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{course.title}</h1>
              <p className="text-lg text-muted-foreground">{course.overview}</p>
            </div>
            
            <div className="relative">
              <img
                src={courseImages[courseId] || '/assets/generated/hero-training.dim_1200x600.jpg'}
                alt={course.title}
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Course Details */}
      <section className="container py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            {/* Key Topics */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-primary" />
                  <CardTitle>Key Topics Covered</CardTitle>
                </div>
                <CardDescription>
                  Comprehensive curriculum designed by industry experts
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 gap-4">
                  {course.keyTopics.map((topic, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="font-medium">{topic}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Learning Outcomes */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-primary" />
                  <CardTitle>Learning Outcomes</CardTitle>
                </div>
                <CardDescription>
                  What you'll achieve after completing this course
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {course.outcomes.map((outcome, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="sticky top-20">
              <CardHeader>
                <CardTitle>Course Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Duration</span>
                    <Badge variant="secondary">{course.duration}</Badge>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Format</span>
                    <span className="text-sm font-medium">Online</span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Certification</span>
                    <span className="text-sm font-medium">Yes</span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Support</span>
                    <span className="text-sm font-medium">24/7</span>
                  </div>
                </div>

                <Button className="w-full" size="lg" onClick={() => navigate({ to: '/contact' })}>
                  Enroll Now
                </Button>
                
                <p className="text-xs text-center text-muted-foreground">
                  Have questions? <button onClick={() => navigate({ to: '/contact' })} className="text-primary hover:underline">Contact us</button>
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
