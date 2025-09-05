"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronDown, ChevronRight, FileText, Folder } from "lucide-react"

interface DocSection {
  title: string
  items: { title: string; href: string }[]
}

const docSections: DocSection[] = [
  {
    title: "Beginner",
    items: [
      { title: "Getting Started", href: "/docs/beginner/getting-started" },
      { title: "Basic Concepts", href: "/docs/beginner/basic-concepts" },
      { title: "First Steps", href: "/docs/beginner/first-steps" },
    ],
  },
  {
    title: "Networking",
    items: [
      { title: "Network Fundamentals", href: "/docs/networking/fundamentals" },
      { title: "TCP/IP Protocol", href: "/docs/networking/tcp-ip" },
      { title: "DNS Configuration", href: "/docs/networking/dns" },
      { title: "Load Balancing", href: "/docs/networking/load-balancing" },
    ],
  },
  {
    title: "Virtualization",
    items: [
      { title: "VM Basics", href: "/docs/virtualization/vm-basics" },
      { title: "Hypervisors", href: "/docs/virtualization/hypervisors" },
      { title: "Resource Management", href: "/docs/virtualization/resources" },
    ],
  },
  {
    title: "Containers",
    items: [
      { title: "Docker Basics", href: "/docs/containers/docker-basics" },
      { title: "Kubernetes", href: "/docs/containers/kubernetes" },
      { title: "Container Security", href: "/docs/containers/security" },
      { title: "Orchestration", href: "/docs/containers/orchestration" },
    ],
  },
  {
    title: "Storage",
    items: [
      { title: "Storage Types", href: "/docs/storage/types" },
      { title: "Backup Strategies", href: "/docs/storage/backup" },
      { title: "Performance Tuning", href: "/docs/storage/performance" },
    ],
  },
  {
    title: "Automation",
    items: [
      { title: "CI/CD Pipelines", href: "/docs/automation/cicd" },
      { title: "Infrastructure as Code", href: "/docs/automation/iac" },
      { title: "Monitoring & Alerting", href: "/docs/automation/monitoring" },
    ],
  },
]

export function DocsSidebar() {
  const [expandedSections, setExpandedSections] = useState<string[]>(["Beginner"])

  const toggleSection = (title: string) => {
    setExpandedSections((prev) => (prev.includes(title) ? prev.filter((s) => s !== title) : [...prev, title]))
  }

  return (
    <div className="sticky top-20 h-[calc(100vh-5rem)] overflow-y-auto py-6">
      <div className="space-y-2">
        <h2 className="text-lg font-semibold mb-4">Documentation</h2>
        {docSections.map((section) => {
          const isExpanded = expandedSections.includes(section.title)
          return (
            <div key={section.title} className="space-y-1">
              <button
                onClick={() => toggleSection(section.title)}
                className="flex items-center justify-between w-full p-2 text-sm font-medium rounded-md hover:bg-accent text-left"
              >
                <div className="flex items-center space-x-2">
                  <Folder className="h-4 w-4" />
                  <span>{section.title}</span>
                </div>
                {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </button>
              {isExpanded && (
                <div className="ml-6 space-y-1">
                  {section.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="flex items-center space-x-2 p-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent rounded-md"
                    >
                      <FileText className="h-3 w-3" />
                      <span>{item.title}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
