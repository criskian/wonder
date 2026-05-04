import { Request, Response } from "express"
import AuthRepository from "./auth.repository"

const signup = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body
        const response = await AuthRepository.createUser({ email, password })
        res.json(response)
    } catch (error: unknown) {
        const status = error instanceof Error && "status" in error && typeof error.status === "number"
            ? error.status
            : 500
        const message = error instanceof Error ? error.message : "Unable to sign up"
        res.status(status).json({ message })
    }
}

const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body
        const response = await AuthRepository.loginUser({ email, password })
        res.json(response)
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Invalid credentials"
        res.status(401).json({ message })
    }
}


export default { signup, login }
