"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

type TabSelectionContextType = {
  activeTab: string
  setActiveTab: (tab: string) => void
}

const TabSelectionContext = createContext<TabSelectionContextType | undefined>(undefined)

export function TabSelectionProvider({ children }: { children: ReactNode }) {
  const [activeTab, setActiveTab] = useState("overview")

  return <TabSelectionContext.Provider value={{ activeTab, setActiveTab }}>{children}</TabSelectionContext.Provider>
}

export function useTabSelection() {
  const context = useContext(TabSelectionContext)
  if (context === undefined) {
    throw new Error("useTabSelection must be used within a TabSelectionProvider")
  }
  return context
}

