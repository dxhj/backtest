import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { MaintenancePerformanceGrid } from '../table-performance'
import { api } from '@/lib/api'
import { exportToExcel } from '@/lib/excel-export'

// Mock dependencies
jest.mock('@/lib/api')
jest.mock('@/lib/excel-export')
jest.mock('@/lib/error-translations', () => ({
  translateError: (msg: string) => msg,
}))

const mockApi = api as jest.Mocked<typeof api>

const mockData = [
  {
    Familia: 'COMPRESSORES',
    DF: 85.5,
    MTBF: 120.5,
    MTTR: 4.2,
    Paradas: 15,
    tempo_prev: 1800,
    tempo_corretiva: 63,
  },
  {
    Familia: 'BOMBAS',
    DF: 92.3,
    MTBF: 200.8,
    MTTR: 2.5,
    Paradas: 8,
    tempo_prev: 2000,
    tempo_corretiva: 20,
  },
]

describe('MaintenancePerformanceGrid', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockApi.get.mockResolvedValue({
      data: {
        success: true,
        data: mockData,
      },
    } as any)
  })

  it('should render loading state initially', () => {
    render(<MaintenancePerformanceGrid />)
    // The component fetches data on mount, so we might see loading
    expect(screen.getByText(/carregando/i)).toBeInTheDocument()
  })

  it('should fetch and display data', async () => {
    render(<MaintenancePerformanceGrid />)

    await waitFor(() => {
      expect(mockApi.get).toHaveBeenCalledWith(
        '/maintenance/reports/performance-indicator',
        expect.objectContaining({
          params: expect.any(Object),
        })
      )
    })
  })

  it('should not send empty date parameters', async () => {
    render(<MaintenancePerformanceGrid />)

    await waitFor(() => {
      const callArgs = mockApi.get.mock.calls[0]
      const params = callArgs[1]?.params || {}
      
      // Should only include non-empty params
      if (!params.startDate || params.startDate.trim() === '') {
        expect(params).not.toHaveProperty('startDate')
      }
      if (!params.endDate || params.endDate.trim() === '') {
        expect(params).not.toHaveProperty('endDate')
      }
    })
  })

  it('should handle API errors gracefully', async () => {
    mockApi.get.mockRejectedValue({
      response: {
        data: {
          message: 'Erro ao buscar dados',
        },
      },
    })

    render(<MaintenancePerformanceGrid />)

    await waitFor(() => {
      expect(mockApi.get).toHaveBeenCalled()
    })

    // Should not crash and should show empty state
    await waitFor(() => {
      expect(screen.queryByText(/nenhum resultado/i)).toBeInTheDocument()
    })
  })
})




