import * as XLSX from 'xlsx'
import { PerformanceManutencao } from '@/components/table-performance'

export function exportToExcel(
  data: PerformanceManutencao[],
  filename: string = 'performance-manutencao'
) {
  // Create a new workbook
  const workbook = XLSX.utils.book_new()

  // Prepare data with formatted headers
  const excelData = data.map((item) => ({
    'Família': item.Familia,
    'DF (%)': item.DF,
    'MTBF (h)': item.MTBF,
    'MTTR (h)': item.MTTR,
    'Paradas': item.Paradas,
    'Tempo Previsto (h)': item.tempo_prev,
    'Tempo Corretiva (h)': item.tempo_corretiva,
  }))

  // Create worksheet from data
  const worksheet = XLSX.utils.json_to_sheet(excelData)

  // Set column widths for better readability
  const columnWidths = [
    { wch: 20 }, // Família
    { wch: 12 }, // DF (%)
    { wch: 12 }, // MTBF (h)
    { wch: 12 }, // MTTR (h)
    { wch: 10 }, // Paradas
    { wch: 18 }, // Tempo Previsto (h)
    { wch: 18 }, // Tempo Corretiva (h)
  ]
  worksheet['!cols'] = columnWidths

  // Add worksheet to workbook
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Performance Manutenção')

  // Generate filename with current date
  const date = new Date().toISOString().split('T')[0]
  const finalFilename = `${filename}_${date}.xlsx`

  // Write file and trigger download
  XLSX.writeFile(workbook, finalFilename)
}




