"use client"

import type React from "react"
import { createContext, useState, useEffect } from "react"
import { useBubbleAPI } from "@/hooks/use-bubble-api"

type User = {
  id: string
  name: string
  email: string
  logo?: string
  degree?: string
  university?: string
  clubs?: string[]
  interests?: string[]
  bio?: string
  socialLinks?: any
}

type AuthContextType = {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (
    name: string,
    email: string,
    password: string,
    logo: File,
    degree: string,
    university: string,
    clubs: string[],
    interests: string[],
    bio: string,
    socialLinks: any,
  ) => Promise<void>
  logout: () => Promise<void>
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: true,
  login: async () => {},
  register: async () => {},
  logout: async () => {},
})

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const { createUser, authenticateUser } = useBubbleAPI()

  useEffect(() => {
    const storedUser = localStorage.getItem("morph_user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    try {
      const userData = await authenticateUser(email, password)
      setUser(userData)
      localStorage.setItem("morph_user", JSON.stringify(userData))
    } catch (error) {
      throw new Error("Invalid credentials")
    }
  }

  const register = async (
    name: string,
    email: string,
    password: string,
    logo: File,
    degree: string,
    university: string,
    clubs: string[],
    interests: string[],
    bio: string,
    socialLinks: any,
  ) => {
    try {
      const userData = await createUser(
        name,
        email,
        password,
        logo,
        degree,
        university,
        clubs,
        interests,
        bio,
        socialLinks,
      )
      setUser(userData)
      localStorage.setItem("morph_user", JSON.stringify(userData))
    } catch (error) {
      throw new Error("Failed to create account")
    }
  }

  const logout = async () => {
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        setUser(null)
        localStorage.removeItem("morph_user")
        resolve()
      }, 500)
    })
  }

  return <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>{children}</AuthContext.Provider>
}
