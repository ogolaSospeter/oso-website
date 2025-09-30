"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { useNavigationWithLoading } from "@/app/hooks/useNavigationWithLoading"
import { Button } from "@/components/ui/button"
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";

import { useState } from "react"
const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Blog", href: "/blog" },
  { name: "Careers", href: "/careers" },
  { name: "Contact", href: "/contact" },
]

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const pathname = usePathname()
  const { navigateWithLoading } = useNavigationWithLoading()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const isActive = (path: string) => pathname === path

  const handleNavigation = (path: string) => {
    setIsMenuOpen(false)
    navigateWithLoading(path)
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background">
      <div className="container flex h-16 items-center justify-between">
      <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center space-x-2">
            <Image
              src="/optimized/logo.png"
              alt="OSO SOFTNOVA SOLUTIONS Logo"
              width={32}
              height={32}
              className="h-8 w-8"
            />
            <span className="hidden font-bold sm:inline-block">OSO SOFTNOVA SOLUTIONS</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link
            href="/"
            className={`text-sm font-small transition-colors hover:text-primary ${
              isActive("/") ? "text-primary" : "text-muted-foreground"
            }`}
            onClick={() => handleNavigation("/")}
          >
            Home
          </Link>
          <Link
            href="/services"
            className={`text-sm font-medium transition-colors hover:text-primary ${
              isActive("/services") ? "text-primary" : "text-muted-foreground"
            }`}
            onClick={() => handleNavigation("/services")}
          >
            Services
          </Link>
          <Link
            href="/portfolio"
            className={`text-sm font-medium transition-colors hover:text-primary ${
              isActive("/portfolio") ? "text-primary" : "text-muted-foreground"
            }`}
            onClick={() => handleNavigation("/portfolio")}
          >
            Projects
          </Link>
          <Link
            href="/careers"
            className={`text-sm font-medium transition-colors hover:text-primary ${
              isActive("/careers") ? "text-primary" : "text-muted-foreground"
            }`}
            onClick={() => handleNavigation("/careers")}
          >
            Careers
          </Link>
          <Link
            href="/contact"
            className={`text-sm font-medium transition-colors hover:text-primary ${
              isActive("/contact") ? "text-primary" : "text-muted-foreground"
            }`}
            onClick={() => handleNavigation("/contact")}
          >
            Contact
          </Link>

          {/* Theme Toggle Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="h-9 w-9"
          >
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="absolute top-16 left-0 right-0 bg-background border-b md:hidden">
            <nav className="container py-4 flex flex-col space-y-4">
              <Link
                href="/"
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  isActive("/") ? "text-primary" : "text-muted-foreground"
                }`}
                onClick={() => handleNavigation("/")}
              >
                Home
              </Link>
              <Link
                href="/services"
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  isActive("/services") ? "text-primary" : "text-muted-foreground"
                }`}
                onClick={() => handleNavigation("/services")}
              >
                Services
              </Link>
              <Link
                href="/portfolio"
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  isActive("/portfolio") ? "text-primary" : "text-muted-foreground"
                }`}
                onClick={() => handleNavigation("/portfolio")}
              >
                Portfolio
              </Link>
              <Link
                href="/careers"
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  isActive("/careers") ? "text-primary" : "text-muted-foreground"
                }`}
                onClick={() => handleNavigation("/careers")}
              >
                Careers
              </Link>
              <Link
                href="/contact"
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  isActive("/contact") ? "text-primary" : "text-muted-foreground"
                }`}
                onClick={() => handleNavigation("/contact")}
              >
                Contact
              </Link>

              {/* Theme Toggle Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="h-9 w-9"
          >
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
