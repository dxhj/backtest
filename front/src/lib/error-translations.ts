/**
 * Traduz mensagens de erro comuns do inglês para português
 */
export function translateError(message: string | undefined | null): string {
  if (!message) {
    return 'Ocorreu um erro inesperado'
  }

  const errorTranslations: Record<string, string> = {
    // Erros de rede
    'Network Error': 'Erro de conexão. Verifique sua internet.',
    'timeout of': 'Tempo de espera esgotado. Tente novamente.',
    'Request failed with status code': 'Erro na requisição. Código de status:',
    'ECONNREFUSED': 'Não foi possível conectar ao servidor.',
    'ENOTFOUND': 'Servidor não encontrado.',
    
    // Erros HTTP comuns
    '401': 'Não autorizado. Faça login novamente.',
    '403': 'Acesso negado.',
    '404': 'Recurso não encontrado.',
    '500': 'Erro interno do servidor. Tente novamente mais tarde.',
    '502': 'Servidor temporariamente indisponível.',
    '503': 'Serviço temporariamente indisponível.',
    
    // Erros de autenticação
    'Unauthorized': 'Não autorizado. Verifique suas credenciais.',
    'Invalid credentials': 'Credenciais inválidas.',
    'Invalid token': 'Token inválido. Faça login novamente.',
    'Token expired': 'Sessão expirada. Faça login novamente.',
    'No token provided': 'Token não fornecido.',
    'JWT secret not configured': 'Configuração de segurança inválida.',
    
    // Erros de validação
    'Validation failed': 'Validação falhou.',
    'Invalid input': 'Dados inválidos.',
    
    // Erros genéricos
    'An error occurred': 'Ocorreu um erro.',
    'Internal server error': 'Erro interno do servidor.',
    'Bad Request': 'Requisição inválida.',
    'Not Found': 'Não encontrado.',
    'Forbidden': 'Acesso negado.',
  }

  // Verifica se a mensagem corresponde exatamente a alguma tradução
  const exactMatch = errorTranslations[message]
  if (exactMatch) {
    return exactMatch
  }

  // Verifica se a mensagem contém alguma chave de tradução
  for (const [key, translation] of Object.entries(errorTranslations)) {
    if (message.toLowerCase().includes(key.toLowerCase())) {
      // Se for um código de status, adiciona o código à mensagem
      if (key.match(/^\d{3}$/)) {
        const statusCode = message.match(/\d{3}/)?.[0]
        return statusCode ? `${translation} ${statusCode}` : translation
      }
      return translation
    }
  }

  // Se não encontrar tradução, retorna a mensagem original
  // Mas tenta melhorar mensagens comuns do axios
  if (message.includes('status code')) {
    const statusMatch = message.match(/status code (\d+)/)
    if (statusMatch) {
      const code = statusMatch[1]
      const statusMessages: Record<string, string> = {
        '400': 'Requisição inválida.',
        '401': 'Não autorizado. Faça login novamente.',
        '403': 'Acesso negado.',
        '404': 'Recurso não encontrado.',
        '500': 'Erro interno do servidor.',
        '502': 'Servidor temporariamente indisponível.',
        '503': 'Serviço temporariamente indisponível.',
      }
      return statusMessages[code] || `Erro ${code}. Tente novamente.`
    }
  }

  return message
}

