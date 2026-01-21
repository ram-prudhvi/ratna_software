import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useGetInstituteInfo } from '@/hooks/useQueries';
import { Target, Users, BookOpen, Award, TrendingUp, Heart } from 'lucide-react';

export default function AboutPage() {
  const { data: instituteInfo, isLoading } = useGetInstituteInfo();

  if (isLoading) {
    return (
      <div className="container py-16">
        <Skeleton className="h-12 w-64 mb-8 mx-auto" />
        <div className="grid md:grid-cols-2 gap-8">
          <Skeleton className="h-96 w-full" />
          <Skeleton className="h-96 w-full" />
        </div>
      </div>
    );
  }

  const sections = [
    {
      icon: Target,
      title: 'Our Mission',
      content: instituteInfo?.mission || '',
      color: 'text-chart-1',
    },
    {
      icon: BookOpen,
      title: 'Teaching Approach',
      content: instituteInfo?.teachingApproach || '',
      color: 'text-chart-2',
    },
    {
      icon: Users,
      title: 'Team Expertise',
      content: instituteInfo?.teamExpertise || '',
      color: 'text-chart-3',
    },
    {
      icon: TrendingUp,
      title: 'Our Background',
      content: instituteInfo?.background || '',
      color: 'text-chart-4',
    },
  ];

  const values = [
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for excellence in everything we do, from curriculum design to student support.',
    },
    {
      icon: Heart,
      title: 'Student Success',
      description: 'Your success is our success. We are committed to helping you achieve your career goals.',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'We foster a supportive learning community where students can grow together.',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-16 md:py-24">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge variant="secondary" className="w-fit">About Us</Badge>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                Empowering the Next Generation of{' '}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Tech Professionals
                </span>
              </h1>
              <p className="text-lg text-muted-foreground">
                We are dedicated to providing high-quality, practical training that prepares students for successful careers in software development and testing.
              </p>
            </div>
            <div className="relative">
              <img
                src="/assets/generated/about-us.dim_600x400.jpg"
                alt="About TechLearn Institute"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="container py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-8">
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Icon className={`h-5 w-5 ${section.color}`} />
                    </div>
                    <CardTitle>{section.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{section.content}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-muted/50 py-16 md:py-24">
        <div className="container">
          <div className="text-center space-y-4 mb-12">
            <Badge variant="secondary" className="w-fit mx-auto">Our Values</Badge>
            <h2 className="text-3xl md:text-4xl font-bold">What Drives Us</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our core values guide everything we do and shape the learning experience we provide
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="text-center">
                  <CardHeader>
                    <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>{value.title}</CardTitle>
                    <CardDescription>{value.description}</CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container py-16 md:py-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: '500+', label: 'Students Trained' },
            { value: '95%', label: 'Success Rate' },
            { value: '10+', label: 'Expert Instructors' },
            { value: '3', label: 'Specialized Programs' },
          ].map((stat, index) => (
            <div key={index} className="text-center space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-primary">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
