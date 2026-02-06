import { isAuthenticated, getToken, clearAuth } from '../auth'

describe('Auth utilities', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear()
    jest.clearAllMocks()
  })

  describe('isAuthenticated', () => {
    it('should return false when no token exists', () => {
      expect(isAuthenticated()).toBe(false)
    })

    it('should return true when token exists', () => {
      localStorage.setItem('token', 'test-token')
      expect(isAuthenticated()).toBe(true)
    })
  })

  describe('getToken', () => {
    it('should return null when no token exists', () => {
      expect(getToken()).toBeNull()
    })

    it('should return token when it exists', () => {
      const token = 'test-token-123'
      localStorage.setItem('token', token)
      expect(getToken()).toBe(token)
    })
  })

  describe('clearAuth', () => {
    it('should remove token from localStorage', () => {
      localStorage.setItem('token', 'test-token')
      expect(localStorage.getItem('token')).toBe('test-token')
      
      clearAuth()
      expect(localStorage.getItem('token')).toBeNull()
    })

    it('should not throw error when no token exists', () => {
      expect(() => clearAuth()).not.toThrow()
    })
  })
})




