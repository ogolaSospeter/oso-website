"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function AdminRegisterPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: any) {
    e.preventDefault();
    setMessage("");
    setSuccess(false);
    if (!username || !password) {
      setMessage("Username and password required");
      return;
    }
    if (password !== confirm) {
      setMessage("Passwords do not match");
      return;
    }
    setLoading(true);
    const res = await fetch("/api/admin/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });
    setLoading(false);
    if (res.ok) {
      setSuccess(true);
      setMessage("Admin registered! Redirecting to login...");
      setUsername(""); setPassword(""); setConfirm("");
      setTimeout(() => router.push("/admin"), 1500);
    } else {
      const data = await res.json();
      setMessage(data.error || "Registration failed");
    }
  }

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="bg-white dark:bg-muted rounded-xl shadow-lg p-8 border border-muted-foreground/10 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-center">Register Admin</h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <input type="text" value={username} onChange={e => setUsername(e.target.value)} placeholder="Username" className="border rounded px-3 py-2 w-full" required />
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" className="border rounded px-3 py-2 w-full" required />
          <input type="password" value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="Confirm Password" className="border rounded px-3 py-2 w-full" required />
          <Button type="submit" className="w-full" disabled={loading}>{loading ? "Registering..." : "Register"}</Button>
        </form>
        {message && <div className={`mt-4 text-center ${success ? "text-green-600" : "text-red-500"}`}>{message}</div>}
      </div>
    </div>
  );
} 