import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Clock, User, ArrowRight } from "lucide-react"
import Link from "next/link"

const tutorials = [
  {
    id: 1,
    title: "Setting Up Your First Docker Container",
    description: "Learn how to create, configure, and deploy your first Docker container with practical examples.",
    tags: ["Beginner", "Docker", "Containers"],
    readTime: "15 min",
    author: "Sarah Chen",
    image: "/docker-container-setup-tutorial.jpg",
    href: "/tutorials/docker-container-setup",
  },
  {
    id: 2,
    title: "Kubernetes Deployment Strategies",
    description: "Explore different deployment strategies in Kubernetes and learn when to use each approach.",
    tags: ["Advanced", "Kubernetes", "DevOps"],
    readTime: "25 min",
    author: "Mike Rodriguez",
    image: "/kubernetes-deployment-strategies.jpg",
    href: "/tutorials/kubernetes-deployment",
  },
  {
    id: 3,
    title: "Building CI/CD Pipelines with GitHub Actions",
    description: "Step-by-step guide to creating automated CI/CD pipelines using GitHub Actions.",
    tags: ["Intermediate", "CI/CD", "Automation"],
    readTime: "20 min",
    author: "Alex Johnson",
    image: "/github-actions-cicd-pipeline.jpg",
    href: "/tutorials/github-actions-cicd",
  },
  {
    id: 4,
    title: "Network Security Best Practices",
    description: "Essential security practices for protecting your cloud infrastructure and applications.",
    tags: ["Advanced", "Security", "Networking"],
    readTime: "30 min",
    author: "Emma Davis",
    image: "/network-security-cloud-infrastructure.jpg",
    href: "/tutorials/network-security",
  },
  {
    id: 5,
    title: "Infrastructure as Code with Terraform",
    description: "Learn how to manage your infrastructure using Terraform and best practices for IaC.",
    tags: ["Intermediate", "Terraform", "IaC"],
    readTime: "35 min",
    author: "David Kim",
    image: "/terraform-infrastructure-as-code.jpg",
    href: "/tutorials/terraform-iac",
  },
  {
    id: 6,
    title: "Monitoring and Observability Setup",
    description: "Implement comprehensive monitoring and observability for your applications and infrastructure.",
    tags: ["Advanced", "Monitoring", "Observability"],
    readTime: "40 min",
    author: "Lisa Wang",
    image: "/monitoring-observability-dashboard.jpg",
    href: "/tutorials/monitoring-observability",
  },
]

const categories = ["All", "Beginner", "Intermediate", "Advanced", "Docker", "Kubernetes", "CI/CD", "Security"]

export default function TutorialsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Main container centered */}
      <div className="container mx-auto max-w-7xl px-4 py-8">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center space-y-4 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-balance">Tutorials & Guides</h1>
          <p className="text-xl text-muted-foreground text-balance">
            Step-by-step tutorials to help you master cloud development, DevOps, and infrastructure management.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="max-w-6xl mx-auto mb-8 space-y-6">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search tutorials..." className="pl-10" />
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === "All" ? "default" : "outline"}
                size="sm"
                className="rounded-full"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Tutorials Grid */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tutorials.map((tutorial) => (
              <Card
                key={tutorial.id}
                className="group hover:shadow-lg transition-all duration-200 hover:-translate-y-1"
              >
                <div className="aspect-video overflow-hidden rounded-t-lg">
                  <img
                    src={tutorial.image || "/placeholder.svg"}
                    alt={tutorial.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                </div>
                <CardHeader className="pb-4">
                  <div className="flex flex-wrap gap-1 mb-2">
                    {tutorial.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant={tag === "Beginner" ? "default" : tag === "Advanced" ? "destructive" : "secondary"}
                        className="text-xs"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <CardTitle className="text-lg line-clamp-2">{tutorial.title}</CardTitle>
                  <CardDescription className="line-clamp-3">{tutorial.description}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>{tutorial.readTime}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <User className="h-3 w-3" />
                        <span>{tutorial.author}</span>
                      </div>
                    </div>
                  </div>
                  <Button variant="ghost" className="w-full justify-between group-hover:bg-accent" asChild>
                    <Link href={tutorial.href}>
                      Read Tutorial
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            Load More Tutorials
          </Button>
        </div>
      </div>
    </div>
  )
}
