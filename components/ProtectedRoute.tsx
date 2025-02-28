"use client"

import { useAuth } from "@/contexts/AuthContext"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import type React from "react" // Added import for React

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth()
  console.log("isAuthenticated",isAuthenticated)
  
  
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated) {
      console.log("Redirecting to sign-in page")
      
      router.push("/sign-in")
    }
  }, [isAuthenticated, router])

  if (!isAuthenticated) {
    return null
  }

  return <>{children}</>
}

