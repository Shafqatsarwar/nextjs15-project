// About page demonstrating Next.js 15 best practices
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@components/ui/Card";
import { Button } from "@components/ui/Button";

export default function AboutPage() {
  const bestPractices = [
    {
      title: "Clean Architecture",
      description: "Separation of concerns with clear boundaries between components",
      details: "Organized code into features, components, utils, hooks, and services directories",
    },
    {
      title: "Type Safety",
      description: "Comprehensive TypeScript definitions throughout the app",
      details: "Custom types, interfaces, and type checking for all components and functions",
    },
    {
      title: "Modular Components",
      description: "Reusable and self-contained UI components",
      details: "UI primitives built with composition in mind and proper accessibility",
    },
    {
      title: "Performance Optimized",
      description: "Built-in optimizations for faster loading",
      details: "Image optimization, code splitting, and efficient rendering patterns",
    },
  ];

  const team = [
    {
      name: "Jane Developer",
      role: "Frontend Engineer",
      bio: "Specialized in React and Next.js with 5+ years of experience building scalable web applications.",
    },
    {
      name: "John Smith",
      role: "UI/UX Designer",
      bio: "Designing beautiful and functional user interfaces with a focus on accessibility.",
    },
    {
      name: "Alex Johnson",
      role: "Full Stack Engineer",
      bio: "Building full-stack applications with modern JavaScript frameworks and cloud technologies.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-12">
      <div className="container mx-auto px-4">
        {/* About Hero */}
        <section className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-6">About This Project</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            This Next.js 15 application demonstrates modern development practices, clean architecture, 
            and reusable components following the latest Next.js conventions.
          </p>
        </section>

        {/* Best Practices Section */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Development Best Practices</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              This project implements industry-standard practices for maintainable and scalable applications.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {bestPractices.map((practice, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle>{practice.title}</CardTitle>
                  <CardDescription>{practice.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-400">{practice.details}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Team</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Passionate developers dedicated to building high-quality applications.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-center justify-center w-16 h-16 rounded-full bg-gray-200 dark:bg-gray-700 mb-4 mx-auto">
                    <span className="text-xl">{member.name.charAt(0)}</span>
                  </div>
                  <CardTitle className="text-center">{member.name}</CardTitle>
                  <CardDescription className="text-center">{member.role}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-400 text-center">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center">
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle>Ready to Build Your App?</CardTitle>
              <CardDescription>
                Start with this template to build your next Next.js application with best practices already implemented.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button size="lg" asChild>
                <a href="/">Get Started</a>
              </Button>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}