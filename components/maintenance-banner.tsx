"use client"

import { useEffect, useState } from "react"
import { AlertTriangle } from "lucide-react"

interface Settings {
  maintenanceMode: boolean;
  maintenanceMessage?: string;
}

export default function MaintenanceBanner() {
  const [settings, setSettings] = useState<Settings | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await fetch("/api/admin/settings")
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        const data = await response.json()
        setSettings(data)
      } catch (error) {
        console.error("Failed to fetch settings:", error)
        setError("Failed to load maintenance status")
      }
    }

    fetchSettings()
    // Refresh settings every minute
    const interval = setInterval(fetchSettings, 60000)
    return () => clearInterval(interval)
  }, [])

  if (error) {
    console.error("Maintenance banner error:", error)
    return null
  }

  if (!settings?.maintenanceMode) {
    return null
  }

  return (
    <div className="relative w-full overflow-hidden bg-red-900 text-white">
      <div className="animate-marquee whitespace-nowrap py-2">
        <div className="flex items-center justify-center space-x-4">
          <AlertTriangle className="h-5 w-5" />
          {/* <span className="font-medium">Maintenance Mode Active</span> */}
          <AlertTriangle className="h-5 w-5 text-blue-500" />
          <span>•</span>
          <span>We are currently performing scheduled maintenance over the Weekend</span>
          <span>•</span>
          <span>Some features may be temporarily unavailable</span>
          <span>•</span>
          <span>We apologize for any inconvenience</span>
          <span>•</span>
          <span>Saturday, 14th June, 2025 -- Monday, 16th June, 2025.</span>
        </div>
      </div>
      <style jsx>{`
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
        @keyframes marquee {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(-80%);
          }
        }
      `}</style>
    </div>
  )
} 