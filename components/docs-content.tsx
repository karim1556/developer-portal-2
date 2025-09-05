import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, ArrowRight, Clock, User } from "lucide-react"

export function DocsContent() {
  return (
    <div className="py-6 max-w-4xl">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-6">
        <span>Docs</span>
        <span>/</span>
        <span>Beginner</span>
        <span>/</span>
        <span className="text-foreground">Getting Started</span>
      </nav>

      {/* Article Header */}
      <div className="space-y-4 mb-8">
        <div className="flex items-center space-x-2">
          <Badge variant="secondary">Beginner</Badge>
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>5 min read</span>
            </div>
            <div className="flex items-center space-x-1">
              <User className="h-4 w-4" />
              <span>Updated Dec 2024</span>
            </div>
          </div>
        </div>
        <h1 className="text-4xl font-bold text-balance">Getting Started with Cloud Development</h1>
        <p className="text-xl text-muted-foreground text-balance">
          Learn the fundamentals of cloud computing and set up your first development environment.
        </p>
      </div>

      {/* Content */}
      <div className="prose prose-gray dark:prose-invert max-w-none">
        <h2>Introduction</h2>
        <p>
          Cloud development has revolutionized how we build, deploy, and scale applications. This guide will walk you
          through the essential concepts and tools you need to get started with cloud development.
        </p>

        <h2>Prerequisites</h2>
        <ul>
          <li>Basic understanding of programming concepts</li>
          <li>Familiarity with command line interface</li>
          <li>A computer with internet connection</li>
        </ul>

        <h2>What You'll Learn</h2>
        <p>In this guide, you'll learn:</p>
        <ol>
          <li>Core cloud computing concepts</li>
          <li>Setting up your development environment</li>
          <li>Creating your first cloud application</li>
          <li>Best practices for cloud development</li>
        </ol>

        <Card className="my-6">
          <CardHeader>
            <CardTitle className="text-lg">💡 Pro Tip</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm">
              Start with a simple project to understand the basics before moving to complex architectures. This approach
              will help you build a solid foundation.
            </p>
          </CardContent>
        </Card>

        <h2>Step 1: Understanding Cloud Fundamentals</h2>
        <p>
          Cloud computing provides on-demand access to computing resources over the internet. The three main service
          models are:
        </p>
        <ul>
          <li>
            <strong>IaaS (Infrastructure as a Service)</strong> - Virtual machines, storage, networks
          </li>
          <li>
            <strong>PaaS (Platform as a Service)</strong> - Development platforms and tools
          </li>
          <li>
            <strong>SaaS (Software as a Service)</strong> - Ready-to-use applications
          </li>
        </ul>

        <h2>Step 2: Setting Up Your Environment</h2>
        <p>Before you start developing, you'll need to set up your local development environment:</p>

        <div className="bg-muted p-4 rounded-lg my-4">
          <pre className="text-sm">
            <code>{`# Install Node.js and npm
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verify installation
node --version
npm --version`}</code>
          </pre>
        </div>

        <h2>Next Steps</h2>
        <p>
          Now that you have a basic understanding of cloud development, you're ready to dive deeper into specific
          topics. Check out our networking fundamentals guide to learn about cloud networking concepts.
        </p>
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center mt-12 pt-8 border-t">
        <Button variant="outline" className="flex items-center space-x-2 bg-transparent">
          <ArrowLeft className="h-4 w-4" />
          <span>Previous: Basic Concepts</span>
        </Button>
        <Button className="flex items-center space-x-2">
          <span>Next: First Steps</span>
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
