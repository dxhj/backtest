import { render, screen, fireEvent } from '@testing-library/react'
import { Header } from '../header'
import { clearAuth } from '@/lib/auth'

// Mock next/navigation
const mockPush = jest.fn()
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
    replace: jest.fn(),
    prefetch: jest.fn(),
    back: jest.fn(),
  }),
}))

// Mock auth
jest.mock('@/lib/auth', () => ({
  clearAuth: jest.fn(),
}))

describe('Header', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should render header with title', () => {
    render(<Header />)
    expect(screen.getByText('Performance Manutenção')).toBeInTheDocument()
  })

  it('should render export and logout buttons', () => {
    render(<Header />)
    expect(screen.getByText('Exportar Excel')).toBeInTheDocument()
    expect(screen.getByText('Sair')).toBeInTheDocument()
  })

  it('should call onExportExcel when export button is clicked', () => {
    const mockExport = jest.fn()
    render(<Header onExportExcel={mockExport} />)
    
    const exportButton = screen.getByText('Exportar Excel')
    fireEvent.click(exportButton)
    
    expect(mockExport).toHaveBeenCalledTimes(1)
  })

  it('should show alert when export is clicked without handler', () => {
    const alertSpy = jest.spyOn(window, 'alert').mockImplementation(() => {})
    render(<Header />)
    
    const exportButton = screen.getByText('Exportar Excel')
    fireEvent.click(exportButton)
    
    expect(alertSpy).toHaveBeenCalledWith('Funcionalidade de exportação não disponível')
    alertSpy.mockRestore()
  })

  it('should call clearAuth and redirect on logout', () => {
    render(<Header />)
    
    const logoutButton = screen.getByText('Sair')
    fireEvent.click(logoutButton)
    
    expect(clearAuth).toHaveBeenCalledTimes(1)
    expect(mockPush).toHaveBeenCalledWith('/login')
  })
})

