"use client";
import { AuthProvider, useAuth } from "@/lib/auth-context";
import { Poppins } from "next/font/google";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const navLinks = [
  { href: "/admin", label: "Dashboard" },
];

function AdminNavbar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const [dateTime, setDateTime] = useState(() =>
    new Date().toLocaleString("en-KE", {
      dateStyle: "medium",
      timeStyle: "medium",
      hour12: false,
    })
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setDateTime(
        new Date().toLocaleString("en-KE", {
          dateStyle: "medium",
          timeStyle: "medium",
          hour12: false,
        })
      );
    }, 1000); // update every second

    return () => clearInterval(interval); // cleanup on unmount
  }, []);
  
  return (
    <nav className="w-full bg-muted border-b mb-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
        <div className="flex gap-2">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-3 py-1 rounded font-small hover:bg-accent transition-colors ${pathname === link.href ? "bg-accent text-primary" : "text-muted-foreground"}`}
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <Link href="/admin/register">
            <button className="px-2 py-2 rounded bg-accent text-primary text-xs font-semibold border border-accent hover:bg-accent/80">Register New Admin</button>
          </Link>
          <span className="text-sm text-muted-foreground font-mono w-[310px] inline-block text-right truncate">
            {user ? `${user.username} || ${dateTime}` : "Not logged in"}
          </span>
          <button onClick={logout} className="px-2 py-2 rounded bg-destructive text-white text-xs font-semibold border border-destructive hover:bg-destructive/80">Logout</button>

        </div>
      </div>
    </nav>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <AdminNavbar />
      {children}
      <br /><br />
    </AuthProvider>
  );
} 