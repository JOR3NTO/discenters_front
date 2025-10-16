import { DashboardHero } from "@/components/dashboard-hero"
import { DashboardFeatures } from "@/components/dashboard-features"
import { DashboardHeader } from "@/components/dashboard-header"
import { Footer } from "@/components/footer"

export default function DashboardPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <DashboardHeader />
      <main className="flex-1">
        <DashboardHero />
        <DashboardFeatures />
      </main>
      <Footer />
    </div>
  )
}
