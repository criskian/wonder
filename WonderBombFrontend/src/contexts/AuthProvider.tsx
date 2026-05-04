import { createContext, useContext, useState } from "react"
import { saveTokens, getTokens } from "../utils/storage"

interface AuthContextType {
    accessToken: string | null
    login: (tokens: { accessToken: string }) => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const storedTokens = getTokens()
    const [accessToken, setAccessToken] = useState<string | null>(storedTokens.accessToken ?? null)

    const login = (_tokens: { accessToken: string }) => {
        saveTokens(_tokens)
        setAccessToken(_tokens.accessToken)
    }

    return (
        <AuthContext.Provider value={{ accessToken, login }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)
