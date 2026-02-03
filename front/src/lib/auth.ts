/**
 * Check if user is authenticated by verifying token exists in localStorage
 */
export function isAuthenticated(): boolean {
  if (typeof window === 'undefined') {
    return false
  }
  return !!localStorage.getItem('token')
}

/**
 * Get the authentication token
 */
export function getToken(): string | null {
  if (typeof window === 'undefined') {
    return null
  }
  return localStorage.getItem('token')
}

/**
 * Clear authentication token (logout)
 */
export function clearAuth(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('token')
  }
}

