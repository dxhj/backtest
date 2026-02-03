'use client'

import { useRouter } from 'next/navigation'
import { Button } from './ui/button'
import { FileSpreadsheet, LogOut } from 'lucide-react'
import { clearAuth } from '@/lib/auth'

interface HeaderProps {
  onExportExcel?: () => void
}

export function Header({ onExportExcel }: HeaderProps) {
  const router = useRouter()

  const handleExportExcel = () => {
    if (onExportExcel) {
      onExportExcel()
    } else {
      alert('Funcionalidade de exportação não disponível')
    }
  }

  const handleLogout = () => {
    clearAuth()
    router.push('/login')
  }

  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-8 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="h-8 w-1 bg-blue-600 rounded-full"></div>
        <h1 className="text-2xl font-bold text-gray-900">Performance Manutenção</h1>
      </div>
      <div className="flex items-center gap-3">
        <Button
          onClick={handleExportExcel}
          variant="outline"
          className="gap-2 font-medium hover:bg-green-50 hover:text-green-700 hover:border-green-300 transition-colors"
        >
          <FileSpreadsheet className="h-4 w-4" />
          Exportar Excel
        </Button>
        <Button
          onClick={handleLogout}
          variant="outline"
          className="gap-2 font-medium hover:bg-red-50 hover:text-red-700 hover:border-red-300 transition-colors"
        >
          <LogOut className="h-4 w-4" />
          Sair
        </Button>
      </div>
    </header>
  )
}
