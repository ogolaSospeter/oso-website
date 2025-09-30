"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useAuth } from "@/components/AuthProvider"
import { Button } from "@/components/ui/button"
import { LogOut, User } from "lucide-react"

export function AdminNavbar() {
  const pathname = usePathname()
  const { isAdmin, logout, username } = useAuth()

  return (
    <nav className="border-b">
      <div className="flex h-16 items-center px-4">
        <div className="flex items-center space-x-4">
          <Link
            href="/admin"
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              pathname === "/admin"
                ? "text-primary"
                : "text-muted-foreground"
            )}
          >
            Dashboard
          </Link>
        </div>
        <div className="ml-auto flex items-center space-x-4">
          {isAdmin && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <User className="w-4 h-4" />
              <span>Logged in as {username}</span>
            </div>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={logout}
            className="text-muted-foreground hover:text-primary"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>
    </nav>
  )
} 