import { Header } from '@/components/header'
import { MaintenancePerformanceGrid } from '@/components/table-performance'
import { ProtectedRoute } from '@/components/protected-route'

export default function PerformancePage() {
  return (
    <ProtectedRoute>
      <div className="flex h-screen flex-col bg-gradient-to-br from-gray-50 to-gray-100">
        <Header />
        <main className="flex-1 overflow-hidden">
          <MaintenancePerformanceGrid />
        </main>
      </div>
    </ProtectedRoute>
  )
}
