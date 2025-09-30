"use client"

import Link from "next/link"
import Image from "next/image"
import { Facebook, Twitter, Instagram, Linkedin, Github } from "lucide-react"

export default function Footer() {
  return (
    <footer className="relative w-full border-t border-gray-800 overflow-hidden text-white">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1a] via-[#101827] to-[#0c111d] z-0" />
      <div className="container py-10 relative z-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="flex flex-col gap-2">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/optimized/logo.png"
                alt="OSO SOFTNOVA SOLUTIONS Logo"
                width={32}
                height={32}
                className="h-8 w-8"
              />
              <span className="font-bold">OSO SOFTNOVA SOLUTIONS</span>
            </Link>
            <p className="text-sm opacity-80">
              Innovative software solutions for modern businesses. Transforming ideas into powerful digital experiences.
            </p>
            <div className="flex gap-4 mt-4">
              <Link href="#" className="opacity-70 hover:opacity-100 hover:text-secondary transition-all">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </Link>
              <Link href="#" className="opacity-70 hover:opacity-100 hover:text-secondary transition-all">
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </Link>
              <Link href="#" className="opacity-70 hover:opacity-100 hover:text-secondary transition-all">
                <Github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium">Company</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/about" className="text-sm opacity-70 hover:opacity-100 hover:text-secondary transition-all">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-sm opacity-70 hover:opacity-100 hover:text-secondary transition-all">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/team" className="text-sm opacity-70 hover:opacity-100 hover:text-secondary transition-all">
                  Our Team
                </Link>
              </li>
            
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium">Services</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/services/web-development" className="text-sm opacity-70 hover:opacity-100 hover:text-secondary transition-all">
                  Web Development
                </Link>
              </li>
              <li>
                <Link href="/services/mobile-apps" className="text-sm opacity-70 hover:opacity-100 hover:text-secondary transition-all">
                  Mobile Applications
                </Link>
              </li>
              <li>
                <Link href="/services/cloud-solutions" className="text-sm opacity-70 hover:opacity-100 hover:text-secondary transition-all">
                  Cloud Solutions
                </Link>
              </li>
              <li>
                <Link href="/services/ai-ml" className="text-sm opacity-70 hover:opacity-100 hover:text-secondary transition-all">
                  AI & Machine Learning
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium">Contact</h3>
            <ul className="mt-4 space-y-2">
              <li className="text-sm opacity-70">Juja, Kiambu</li>
              <li className="text-sm opacity-70">Email: ososoftnovasolutions@gmail.com</li>
              <li className="text-sm opacity-70">+254 (117) 369-339 || +254 (795) 398-253 </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/20 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs opacity-70">
            &copy; {new Date().getFullYear()} OSO SOFTNOVA SOLUTIONS. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/privacy" className="text-xs opacity-70 hover:opacity-100 hover:text-secondary transition-all">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-xs opacity-70 hover:opacity-100 hover:text-secondary transition-all">
              Terms of Service
            </Link>
            <Link href="/cookies" className="text-xs opacity-70 hover:opacity-100 hover:text-secondary transition-all">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
