import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Github, MessageSquare, BookOpen, Bug, Lightbulb, Users, ExternalLink } from "lucide-react"
import Link from "next/link"

export default function ContributePage() {
  const contributionTypes = [
    {
      icon: BookOpen,
      title: "Documentation",
      description: "Help improve our documentation by fixing typos, adding examples, or writing new guides.",
      badge: "Easy",
      badgeColor: "bg-green-500/10 text-green-600 dark:text-green-400",
    },
    {
      icon: Bug,
      title: "Bug Reports",
      description: "Found a bug? Report it on GitHub with detailed steps to reproduce the issue.",
      badge: "Important",
      badgeColor: "bg-red-500/10 text-red-600 dark:text-red-400",
    },
    {
      icon: Lightbulb,
      title: "Feature Requests",
      description: "Have an idea for a new feature? Share it with the community and help shape the future.",
      badge: "Ideas",
      badgeColor: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    },
    {
      icon: MessageSquare,
      title: "Community Support",
      description: "Help other developers by answering questions and sharing your knowledge.",
      badge: "Social",
      badgeColor: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
    },
  ]

  const guidelines = [
    {
      title: "Code of Conduct",
      description: "Be respectful, inclusive, and constructive in all interactions.",
    },
    {
      title: "Quality Standards",
      description: "Follow our coding standards and include tests with your contributions.",
    },
    {
      title: "Documentation",
      description: "Document your changes and update relevant guides when needed.",
    },
    {
      title: "Review Process",
      description: "All contributions go through peer review to maintain quality.",
    },
  ]

  const stats = [
    { label: "Contributors", value: "150+" },
    { label: "Pull Requests", value: "500+" },
    { label: "Issues Resolved", value: "1,200+" },
    { label: "Community Members", value: "5,000+" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto max-w-7xl px-4 py-8">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center space-y-6 mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-balance">Contribute to Developer Portal</h1>
          <p className="text-xl text-muted-foreground text-balance">
            Join our community of developers and help make this platform better for everyone. Every contribution, no
            matter how small, makes a difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="https://github.com/developer-portal" className="flex items-center space-x-2">
                <Github className="h-5 w-5" />
                <span>Contribute on GitHub</span>
                <ExternalLink className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="#guidelines">View Guidelines</Link>
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center space-y-2">
                <div className="text-3xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Ways to Contribute */}
        <div className="max-w-6xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Ways to Contribute</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {contributionTypes.map((type, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-200">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <type.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{type.title}</CardTitle>
                      </div>
                    </div>
                    <Badge className={type.badgeColor}>{type.badge}</Badge>
                  </div>
                  <CardDescription className="text-base">{type.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>

        {/* Contribution Guidelines */}
        <div className="max-w-4xl mx-auto mb-16" id="guidelines">
          <h2 className="text-3xl font-bold text-center mb-12">Contribution Guidelines</h2>
          <div className="space-y-6">
            {guidelines.map((guideline, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{guideline.title}</CardTitle>
                  <CardDescription>{guideline.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>

        {/* Getting Started */}
        <div className="max-w-4xl mx-auto mb-16">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Getting Started</CardTitle>
              <CardDescription>
                Ready to contribute? Here's how to get started with your first contribution.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold">Fork the Repository</h4>
                    <p className="text-sm text-muted-foreground">
                      Fork our GitHub repository to your account and clone it locally.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold">Create a Branch</h4>
                    <p className="text-sm text-muted-foreground">Create a new branch for your feature or bug fix.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold">Make Changes</h4>
                    <p className="text-sm text-muted-foreground">
                      Implement your changes following our coding standards.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                    4
                  </div>
                  <div>
                    <h4 className="font-semibold">Submit Pull Request</h4>
                    <p className="text-sm text-muted-foreground">
                      Submit a pull request with a clear description of your changes.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Community */}
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
            <Users className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-3xl font-bold">Join Our Community</h2>
          <p className="text-lg text-muted-foreground">
            Connect with other contributors, ask questions, and stay updated on the latest developments.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" asChild>
              <Link href="#" className="flex items-center space-x-2">
                <MessageSquare className="h-4 w-4" />
                <span>Discord Community</span>
                <ExternalLink className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="#" className="flex items-center space-x-2">
                <Github className="h-4 w-4" />
                <span>GitHub Discussions</span>
                <ExternalLink className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
