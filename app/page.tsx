import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search, FileText, Book, Code, Users, ArrowRight, Zap, Shield, Globe } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const quickLinks = [
    {
      title: "Documentation",
      description: "Comprehensive guides and references",
      icon: FileText,
      href: "/docs",
      color: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    },
    {
      title: "Tutorials",
      description: "Step-by-step learning resources",
      icon: Book,
      href: "/tutorials",
      color: "bg-green-500/10 text-green-600 dark:text-green-400",
    },
    {
      title: "API Reference",
      description: "Complete API documentation",
      icon: Code,
      href: "/api",
      color: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
    },
    {
      title: "Contribute",
      description: "Help improve our platform",
      icon: Users,
      href: "/contribute",
      color: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
    },
  ]

  const features = [
    {
      icon: Zap,
      title: "Fast & Reliable",
      description: "Lightning-fast documentation with reliable examples and code snippets.",
    },
    {
      icon: Shield,
      title: "Security First",
      description: "Best practices and security guidelines for all your development needs.",
    },
    {
      icon: Globe,
      title: "Community Driven",
      description: "Built by developers, for developers. Join our growing community.",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="container mx-auto max-w-7xl px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold text-balance">Developer Portal</h1>
            <p className="text-xl md:text-2xl text-muted-foreground text-balance">
              A learning hub for cloud, virtualization, and DevOps.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input placeholder="Search documentation, tutorials, and guides..." className="pl-12 h-14 text-lg" />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/docs">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/tutorials">View Tutorials</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="container mx-auto max-w-7xl px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Quick Access</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickLinks.map((link) => (
              <Card key={link.href} className="group hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
                <CardHeader className="pb-4">
                  <div className={`w-12 h-12 rounded-lg ${link.color} flex items-center justify-center mb-4`}>
                    <link.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl">{link.title}</CardTitle>
                  <CardDescription>{link.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="ghost" className="w-full justify-between group-hover:bg-accent" asChild>
                    <Link href={link.href}>
                      Explore
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-muted/50">
        <div className="container mx-auto max-w-7xl px-4 py-16">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Why Choose Our Portal?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                    <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-background">
        <div className="container mx-auto max-w-7xl px-4 py-12">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                  <Code className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="font-bold text-xl">Developer Portal</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Your comprehensive resource for cloud, virtualization, and DevOps learning.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Documentation</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/docs/beginner" className="hover:text-foreground">
                    Beginner
                  </Link>
                </li>
                <li>
                  <Link href="/docs/networking" className="hover:text-foreground">
                    Networking
                  </Link>
                </li>
                <li>
                  <Link href="/docs/virtualization" className="hover:text-foreground">
                    Virtualization
                  </Link>
                </li>
                <li>
                  <Link href="/docs/containers" className="hover:text-foreground">
                    Containers
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/tutorials" className="hover:text-foreground">
                    Tutorials
                  </Link>
                </li>
                <li>
                  <Link href="/api" className="hover:text-foreground">
                    API Reference
                  </Link>
                </li>
                <li>
                  <Link href="/contribute" className="hover:text-foreground">
                    Contribute
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Community</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground">
                    GitHub
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Discord
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Twitter
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t mt-12 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Developer Portal. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
