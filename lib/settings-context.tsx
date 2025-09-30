"use client"

import { createContext, useContext, useEffect, useState } from "react"

interface Settings {
  themeMode: "light" | "dark" | "system"
  lightThemeColor: string
  darkThemeColor: string
}

interface SettingsContextType {
  settings: Settings | null
  isLoading: boolean
  error: string | null
}

const SettingsContext = createContext<SettingsContextType>({
  settings: null,
  isLoading: true,
  error: null,
})

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<Settings | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await fetch("/api/admin/settings")
        if (!response.ok) throw new Error("Failed to fetch settings")
        const data = await response.json()
        setSettings(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load settings")
      } finally {
        setIsLoading(false)
      }
    }

    fetchSettings()
  }, [])

  // Apply theme settings
  useEffect(() => {
    if (!settings) return

    const applyTheme = () => {
      const { themeMode, lightThemeColor, darkThemeColor } = settings
      
      // Get system preference
      const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches
      
      // Determine if we should use dark mode
      const isDark = themeMode === "system" 
        ? systemDark 
        : themeMode === "dark"

      // Apply theme colors
      const root = document.documentElement
      if (isDark) {
        root.style.setProperty("--theme-color", darkThemeColor || "#000000")
        root.classList.add("dark")
      } else {
        root.style.setProperty("--theme-color", lightThemeColor || "#ffffff")
        root.classList.remove("dark")
      }
    }

    applyTheme()

    // Listen for system theme changes if using system preference
    if (settings.themeMode === "system") {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)")
      mediaQuery.addEventListener("change", applyTheme)
      return () => mediaQuery.removeEventListener("change", applyTheme)
    }
  }, [settings])

  return (
    <SettingsContext.Provider value={{ settings, isLoading, error }}>
      {children}
    </SettingsContext.Provider>
  )
}

export function useSettings() {
  const context = useContext(SettingsContext)
  if (context === undefined) {
    throw new Error("useSettings must be used within a SettingsProvider")
  }
  return context
} 