import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@components/ui/Card";
import { Button } from "@components/ui/Button";

export default function Home() {
  const features = [
    {
      title: "App Router",
      description: "Next.js 15's modern file-based routing system",
      icon: "🌐",
    },
    {
      title: "Server Components",
      description: "Render components on the server by default for better performance",
      icon: "⚡",
    },
    {
      title: "TypeScript Support",
      description: "First-class TypeScript integration with type safety",
      icon: "📝",
    },
    {
      title: "Optimized Images",
      description: "Built-in image optimization with next/image",
      icon: "🖼️",
    },
    {
      title: "SEO Optimized",
      description: "Server-side rendering for better SEO performance",
      icon: "🔍",
    },
    {
      title: "Fast Refresh",
      description: "Instant feedback during development with Fast Refresh",
      icon: "🚀",
    },
  ];

  return (
    <div className="font-sans min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
            Next.js 15 Best Practices
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-10">
            A clean and modular Next.js 15 application demonstrating modern development patterns and best practices.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" asChild>
              <a href="#features">Explore Features</a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="https://nextjs.org/docs" target="_blank" rel="noopener noreferrer">
                Read Documentation
              </a>
            </Button>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Modern Development Features</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Built with Next.js 15 using the latest features and best practices for performance and developer experience.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="text-3xl mb-2">{feature.icon}</div>
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-400">
                    This application leverages {feature.title.toLowerCase()} to provide optimal performance and user experience.
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center py-12">
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle>Ready to Get Started?</CardTitle>
              <CardDescription>
                Clone this repository and start building your Next.js 15 application with best practices already implemented.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button asChild>
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                    View on GitHub
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="/docs/getting-started" target="_blank" rel="noopener noreferrer">
                    View Documentation
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
