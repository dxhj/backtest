import { exportToExcel } from '../excel-export'
import { PerformanceManutencao } from '@/components/table-performance'

// Mock xlsx
const mockBookNew = jest.fn(() => ({}))
const mockJsonToSheet = jest.fn(() => ({ '!cols': [] }))
const mockBookAppendSheet = jest.fn()
const mockWriteFile = jest.fn()

jest.mock('xlsx', () => {
  const actualXLSX = jest.requireActual('xlsx')
  return {
    ...actualXLSX,
    utils: {
      ...actualXLSX.utils,
      book_new: jest.fn(() => ({})),
      json_to_sheet: jest.fn(() => ({ '!cols': [] })),
      book_append_sheet: jest.fn(),
    },
    writeFile: jest.fn(),
  }
})

import * as XLSX from 'xlsx'

describe('Excel export', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  const mockData: PerformanceManutencao[] = [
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

  it('should create workbook and worksheet', () => {
    exportToExcel(mockData)

    expect(XLSX.utils.book_new).toHaveBeenCalled()
    expect(XLSX.utils.json_to_sheet).toHaveBeenCalled()
    expect(XLSX.utils.book_append_sheet).toHaveBeenCalled()
    expect(XLSX.writeFile).toHaveBeenCalled()
  })

  it('should format data correctly', () => {
    exportToExcel(mockData)

    const callArgs = (XLSX.utils.json_to_sheet as jest.Mock).mock.calls[0][0]
    
    expect(callArgs).toHaveLength(2)
    expect(callArgs[0]).toMatchObject({
      'Família': 'COMPRESSORES',
      'DF (%)': 85.5,
      'MTBF (h)': 120.5,
      'MTTR (h)': 4.2,
      'Paradas': 15,
      'Tempo Previsto (h)': 1800,
      'Tempo Corretiva (h)': 63,
    })
  })

  it('should generate filename with date', () => {
    exportToExcel(mockData, 'test-file')

    const writeFileCall = (XLSX.writeFile as jest.Mock).mock.calls[0]
    const filename = writeFileCall[1]
    
    expect(filename).toMatch(/^test-file_\d{4}-\d{2}-\d{2}\.xlsx$/)
  })

  it('should handle empty data array', () => {
    expect(() => exportToExcel([])).not.toThrow()
    expect(XLSX.utils.json_to_sheet).toHaveBeenCalledWith([])
  })
})

