import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import LoginPage from '../page'
import { api } from '@/lib/api'
import { isAuthenticated } from '@/lib/auth'

// Mock next/navigation
jest.mock('next/navigation')
const mockPush = jest.fn()
const mockRouter = {
  push: mockPush,
  replace: jest.fn(),
  prefetch: jest.fn(),
  back: jest.fn(),
}

// Mock dependencies
jest.mock('@/lib/api')
jest.mock('@/lib/auth')
jest.mock('lottie-react', () => ({
  __esModule: true,
  default: () => <div data-testid="lottie-animation">Animation</div>,
}))

// Mock useRouter
jest.mock('next/navigation', () => ({
  useRouter: () => mockRouter,
}))

const mockApi = api as jest.Mocked<typeof api>

describe('LoginPage', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    ;(isAuthenticated as jest.Mock).mockReturnValue(false)
    mockApi.post.mockResolvedValue({
      data: {
        success: true,
        data: { access_token: 'test-token' },
      },
    } as any)
  })

  it('should render login form', () => {
    render(<LoginPage />)
    expect(screen.getByText('Bem-vindo de volta')).toBeInTheDocument()
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/senha/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /entrar/i })).toBeInTheDocument()
  })

  it('should show error message on login failure', async () => {
    const errorMessage = 'Credenciais inválidas'
    mockApi.post.mockRejectedValue({
      response: {
        data: {
          message: errorMessage,
        },
      },
    })

    render(<LoginPage />)
    
    const emailInput = screen.getByLabelText(/email/i)
    const passwordInput = screen.getByLabelText(/senha/i)
    const submitButton = screen.getByRole('button', { name: /entrar/i })

    await userEvent.type(emailInput, 'test@example.com')
    await userEvent.type(passwordInput, 'password123')
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText(errorMessage)).toBeInTheDocument()
    })
  })

  it('should redirect to home on successful login', async () => {
    render(<LoginPage />)
    
    const emailInput = screen.getByLabelText(/email/i)
    const passwordInput = screen.getByLabelText(/senha/i)
    const submitButton = screen.getByRole('button', { name: /entrar/i })

    await userEvent.type(emailInput, 'test@example.com')
    await userEvent.type(passwordInput, 'password123')
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(mockApi.post).toHaveBeenCalledWith('/auth/login', {
        email: 'test@example.com',
        password: 'password123',
      })
      expect(mockPush).toHaveBeenCalledWith('/')
    })
  })

  it('should show loading state during login', async () => {
    mockApi.post.mockImplementation(
      () => new Promise((resolve) => setTimeout(() => resolve({ data: { success: true, data: { access_token: 'token' } } } as any), 100))
    )

    render(<LoginPage />)
    
    const emailInput = screen.getByLabelText(/email/i)
    const passwordInput = screen.getByLabelText(/senha/i)
    const submitButton = screen.getByRole('button', { name: /entrar/i })

    await userEvent.type(emailInput, 'test@example.com')
    await userEvent.type(passwordInput, 'password123')
    fireEvent.click(submitButton)

    expect(screen.getByText(/entrando/i)).toBeInTheDocument()
    expect(submitButton).toBeDisabled()
  })
})




