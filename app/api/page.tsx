import { Navigation } from "@/components/navigation"
import { ApiSidebar } from "@/components/api-sidebar"
import { ApiContent } from "@/components/api-content"

export default function ApiPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="container mx-auto max-w-7xl px-4">
        <div className="flex gap-8">
          {/* API Sidebar */}
          <aside className="hidden lg:block w-80 shrink-0">
            <ApiSidebar />
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            <ApiContent />
          </main>
        </div>
      </div>
    </div>
  )
}
