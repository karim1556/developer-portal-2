"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronDown, ChevronRight, Code, Folder } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface ApiEndpoint {
  method: "GET" | "POST" | "PUT" | "DELETE"
  path: string
  title: string
  href: string
}

interface ApiSection {
  title: string
  endpoints: ApiEndpoint[]
}

const apiSections: ApiSection[] = [
  {
    title: "Authentication",
    endpoints: [
      { method: "POST", path: "/auth/login", title: "Login User", href: "/api/auth/login" },
      { method: "POST", path: "/auth/register", title: "Register User", href: "/api/auth/register" },
      { method: "POST", path: "/auth/refresh", title: "Refresh Token", href: "/api/auth/refresh" },
      { method: "POST", path: "/auth/logout", title: "Logout User", href: "/api/auth/logout" },
    ],
  },
  {
    title: "Users",
    endpoints: [
      { method: "GET", path: "/users", title: "List Users", href: "/api/users" },
      { method: "GET", path: "/users/{id}", title: "Get User", href: "/api/users/get" },
      { method: "PUT", path: "/users/{id}", title: "Update User", href: "/api/users/update" },
      { method: "DELETE", path: "/users/{id}", title: "Delete User", href: "/api/users/delete" },
    ],
  },
  {
    title: "Projects",
    endpoints: [
      { method: "GET", path: "/projects", title: "List Projects", href: "/api/projects" },
      { method: "POST", path: "/projects", title: "Create Project", href: "/api/projects/create" },
      { method: "GET", path: "/projects/{id}", title: "Get Project", href: "/api/projects/get" },
      { method: "PUT", path: "/projects/{id}", title: "Update Project", href: "/api/projects/update" },
      { method: "DELETE", path: "/projects/{id}", title: "Delete Project", href: "/api/projects/delete" },
    ],
  },
  {
    title: "Deployments",
    endpoints: [
      { method: "GET", path: "/deployments", title: "List Deployments", href: "/api/deployments" },
      { method: "POST", path: "/deployments", title: "Create Deployment", href: "/api/deployments/create" },
      { method: "GET", path: "/deployments/{id}", title: "Get Deployment", href: "/api/deployments/get" },
      { method: "PUT", path: "/deployments/{id}/status", title: "Update Status", href: "/api/deployments/status" },
    ],
  },
]

const methodColors = {
  GET: "bg-green-500/10 text-green-600 dark:text-green-400",
  POST: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  PUT: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
  DELETE: "bg-red-500/10 text-red-600 dark:text-red-400",
}

export function ApiSidebar() {
  const [expandedSections, setExpandedSections] = useState<string[]>(["Authentication"])

  const toggleSection = (title: string) => {
    setExpandedSections((prev) => (prev.includes(title) ? prev.filter((s) => s !== title) : [...prev, title]))
  }

  return (
    <div className="sticky top-20 h-[calc(100vh-5rem)] overflow-y-auto py-6">
      <div className="space-y-2">
        <h2 className="text-lg font-semibold mb-4">API Reference</h2>
        {apiSections.map((section) => {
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
                  {section.endpoints.map((endpoint) => (
                    <Link
                      key={endpoint.href}
                      href={endpoint.href}
                      className="flex items-center justify-between p-2 text-sm hover:bg-accent rounded-md group"
                    >
                      <div className="flex items-center space-x-2 min-w-0">
                        <Code className="h-3 w-3 shrink-0" />
                        <span className="truncate">{endpoint.title}</span>
                      </div>
                      <Badge variant="secondary" className={`text-xs shrink-0 ml-2 ${methodColors[endpoint.method]}`}>
                        {endpoint.method}
                      </Badge>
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
