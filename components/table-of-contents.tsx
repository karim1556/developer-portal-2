"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

const tocItems = [
  { id: "introduction", title: "Introduction", level: 2 },
  { id: "prerequisites", title: "Prerequisites", level: 2 },
  { id: "what-youll-learn", title: "What You'll Learn", level: 2 },
  { id: "step-1-understanding-cloud-fundamentals", title: "Step 1: Understanding Cloud Fundamentals", level: 2 },
  { id: "step-2-setting-up-your-environment", title: "Step 2: Setting Up Your Environment", level: 2 },
  { id: "next-steps", title: "Next Steps", level: 2 },
]

export function TableOfContents() {
  const [activeId, setActiveId] = useState<string>("")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: "-20% 0% -35% 0%" },
    )

    tocItems.forEach((item) => {
      const element = document.getElementById(item.id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="sticky top-20 h-[calc(100vh-5rem)] overflow-y-auto py-6">
      <div className="space-y-2">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">On This Page</h3>
        <nav className="space-y-1">
          {tocItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={cn(
                "block text-sm py-1 px-2 rounded-md transition-colors hover:bg-accent hover:text-accent-foreground",
                item.level === 3 && "ml-4",
                activeId === item.id ? "bg-accent text-accent-foreground font-medium" : "text-muted-foreground",
              )}
            >
              {item.title}
            </a>
          ))}
        </nav>
      </div>
    </div>
  )
}
