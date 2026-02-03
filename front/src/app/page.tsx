'use client'

import { useRef } from 'react'
import { Header } from '@/components/header'
import { MaintenancePerformanceGrid, MaintenancePerformanceGridRef } from '@/components/table-performance'
import { ProtectedRoute } from '@/components/protected-route'

export default function PerformancePage() {
  const gridRef = useRef<MaintenancePerformanceGridRef>(null)

  const handleExportExcel = () => {
    gridRef.current?.exportToExcel()
  }

  return (
    <ProtectedRoute>
      <div className="flex h-screen flex-col bg-gradient-to-br from-gray-50 to-gray-100">
        <Header onExportExcel={handleExportExcel} />
        <main className="flex-1 overflow-hidden">
          <MaintenancePerformanceGrid ref={gridRef} />
        </main>
      </div>
    </ProtectedRoute>
  )
}
