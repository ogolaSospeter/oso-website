"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import LoadingSpinner from "@/components/LoadingSpinner";

const ROLES = [
  "CEO & Founder",
  "CTO",
  "COO",
  "CFO",
  "Lead Developer",
  "Frontend Developer",
  "Backend Developer",
  "Designer",
  "Marketing",
  "Operations",
];

export default function EditTeamMemberPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const [form, setForm] = useState<any>({ socialLinks: {} });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch(`/api/teams`).then(res => res.json()).then(data => {
      const member = data.find((m: any) => m.id === id);
      if (member) setForm({ ...member, socialLinks: member.socialLinks || {} });
      setLoading(false);
    });
  }, [id]);

  function handleChange(e: any) {
    const { name, value } = e.target;
    if (name.startsWith("socialLinks.")) {
      setForm({ ...form, socialLinks: { ...form.socialLinks, [name.split(".")[1]]: value } });
    } else {
      setForm({ ...form, [name]: value });
    }
  }

  async function handleSubmit(e: any) {
    e.preventDefault();
    setSaving(true);
    const payload = {
      ...form,
      id,
      featured: form.featured ? 1 : 0,
    };
    await fetch("/api/teams", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setMessage("Team member updated!");
    setTimeout(() => router.push("/admin/team"), 1200);
  }

  if (loading) return <LoadingSpinner />;  

  return (
    <div className="max-w-2xl mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-4">Edit Team Member</h2>
      {message && <div className="mb-4 text-green-600">{message}</div>}
      <form className="space-y-4 mb-8" onSubmit={handleSubmit}>
        <div>
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" value={form.name || ""} onChange={handleChange} required />
        </div>
        <div>
          <Label htmlFor="role">Role</Label>
          <select id="role" name="role" value={form.role || ""} onChange={handleChange} className="border rounded px-3 py-2 w-full">
            <option value="">Select a role</option>
            {ROLES.map(role => <option key={role} value={role}>{role}</option>)}
            <option value="custom">Other (enter below)</option>
          </select>
          {form.role === "custom" && (
            <Input name="role" placeholder="Enter custom role" value={form.roleCustom || ""} onChange={e => setForm({ ...form, role: e.target.value })} />
          )}
        </div>
        <div>
          <Label htmlFor="department">Department</Label>
          <Input id="department" name="department" value={form.department || ""} onChange={handleChange} />
        </div>
        <div>
          <Label htmlFor="image">Image URL</Label>
          <Input id="image" name="image" value={form.image || ""} onChange={handleChange} />
        </div>
        <div>
          <Label htmlFor="bio">Bio</Label>
          <Textarea id="bio" name="bio" value={form.bio || ""} onChange={handleChange} />
        </div>
        <div>
          <Label htmlFor="shortBio">Short Bio</Label>
          <Textarea id="shortBio" name="shortBio" value={form.shortBio || ""} onChange={handleChange} />
        </div>
        <div>
          <Label>Social Links</Label>
          <div className="flex gap-2">
            <Input name="socialLinks.linkedin" placeholder="LinkedIn" value={form.socialLinks?.linkedin || ""} onChange={handleChange} />
            <Input name="socialLinks.twitter" placeholder="Twitter" value={form.socialLinks?.twitter || ""} onChange={handleChange} />
            <Input name="socialLinks.github" placeholder="GitHub" value={form.socialLinks?.github || ""} onChange={handleChange} />
            <Input name="socialLinks.instagram" placeholder="Instagram" value={form.socialLinks?.instagram || ""} onChange={handleChange} />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <input type="checkbox" id="featured" name="featured" checked={!!form.featured} onChange={e => setForm({ ...form, featured: e.target.checked })} />
          <Label htmlFor="featured">Featured</Label>
        </div>
        <Button type="submit" className="bg-green-600 hover:bg-green-700 text-white" disabled={saving}>Save Changes</Button>
      </form>
    </div>
  );
} 