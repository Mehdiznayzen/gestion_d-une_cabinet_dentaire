import { RecentActivity } from "@/components/dashboard/RecentActivity"
import { RevenueChart } from "@/components/dashboard/RevenueChart"
import { StatsCards } from "@/components/dashboard/StatsCards"
import { TreatmentsChart } from "@/components/dashboard/TreatmentsChart"
import UpcomingAppointments from "@/components/dashboard/UpcomingAppointments"

const DashboardPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Tableau de bord</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Bienvenue, Dr. Martin. Voici un aperçu de votre cabinet.
        </p>
      </div>

      <StatsCards />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>
        <TreatmentsChart />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <UpcomingAppointments />
        </div>
        <RecentActivity />
      </div>
    </div>
  )
}

export default DashboardPage