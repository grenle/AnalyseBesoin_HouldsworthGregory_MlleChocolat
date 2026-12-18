import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { loadToken, removeToken, storeToken } from './authService'


type AuthContextType = {
    token: string | null
    isLoading: boolean,
    login: (techId : string) => Promise<void>,
    logout: () => Promise<void>,
}


type AuthProviderProps = {
    children: ReactNode
}


const AuthContext = createContext<AuthContextType | null>(null)


export function AuthProvider ({ children }: AuthProviderProps) {
  const [ token, setToken ] = useState<string | null>(null)
  const [ isLoading, setIsLoading ] = useState<boolean>(true)

  useEffect(() => {
    async function init () {
      try {
        const storedToken = await loadToken()
        setToken(storedToken)
      }
            catch (exception) {
              setToken(null)
            }
            finally {
              setIsLoading(false)
            }
    }
    init()
  }, [])

  async function login (techId: string) {
    console.log('login in as', techId)
    await storeToken(`${techId}-opaque`)
    setToken(`${techId}-opaque`)
  }

  async function logout () {
    await removeToken()
    setToken(null)
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        isLoading,
        login,
        logout,
      }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth () {
  const context = useContext(AuthContext)

  if (context == null) {
    throw new Error('useAuth must be used in an AuthProvider')
  }

  return context
}
