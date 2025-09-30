"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function EditProjectPage() {
  const router = useRouter();
  const { id } = useParams();
  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const CATEGORY_OPTIONS = [
    "Web Development",
    "Mobile Development",
    "Enterprise Software",
    "Cloud Solutions",
    "AI & ML",
    "Uncategorized"
  ];

  useEffect(() => {
    fetch(`/api/projects/${id}`)
      .then(res => res.json())
      .then(data => {
        setProject(data);
        setLoading(false);
      });
  }, [id]);

  function handleChange(e: any) {
    setProject({ ...project, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: any) {
    e.preventDefault();
    setSaving(true);
    setError("");
    const res = await fetch(`/api/projects/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(project),
    });
    if (res.ok) {
      router.push("/admin/projects");
    } else {
      setError("Failed to update project");
    }
    setSaving(false);
  }

  if (loading) return <LoadingSpinner />;  
  if (!project) return <div className="p-8 text-center text-red-500">Project not found</div>;

  return (
    <div className="max-w-xl mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-6">Edit Project</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input name="title" value={project.title || ""} onChange={handleChange} className="border rounded px-3 py-2" placeholder="Title" required />
        <input name="slug" value={project.slug || ""} onChange={handleChange} className="border rounded px-3 py-2" placeholder="Slug" required />
        <select name="category" value={project.category || ""} onChange={handleChange} className="border rounded px-3 py-2" required>
          <option value="">Select Category</option>
          {CATEGORY_OPTIONS.map(option => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
        <input name="image" value={project.image || ""} onChange={handleChange} className="border rounded px-3 py-2" placeholder="Image URL" />
        <input name="caseStudyUrl" value={project.caseStudyUrl || ""} onChange={handleChange} className="border rounded px-3 py-2" placeholder="Case Study URL" />
        <textarea name="description" value={project.description || ""} onChange={handleChange} className="border rounded px-3 py-2" placeholder="Description" rows={4} />
        <input name="client" value={project.client || ""} onChange={handleChange} className="border rounded px-3 py-2" placeholder="Client" />
        <input name="date" value={project.date || ""} onChange={handleChange} className="border rounded px-3 py-2" placeholder="Date (e.g. 2024-06-10)" />
        <input name="duration" value={project.duration || ""} onChange={handleChange} className="border rounded px-3 py-2" placeholder="Duration (e.g. 3 months)" />
        <textarea name="challenge" value={project.challenge || ""} onChange={handleChange} className="border rounded px-3 py-2" placeholder="Challenge" rows={2} />
        <textarea name="solution" value={project.solution || ""} onChange={handleChange} className="border rounded px-3 py-2" placeholder="Solution" rows={2} />
        <textarea name="results" value={Array.isArray(project.results) ? project.results.join("\n") : project.results || ""} onChange={e => setProject({ ...project, results: e.target.value.split("\n") })} className="border rounded px-3 py-2" placeholder="Results (one per line)" rows={3} />
        <textarea name="services" value={Array.isArray(project.services) ? project.services.join(", ") : project.services || ""} onChange={e => setProject({ ...project, services: e.target.value.split(",").map(s => s.trim()).filter(Boolean) })} className="border rounded px-3 py-2" placeholder="Services (comma separated)" rows={2} />
        <textarea name="technologies" value={Array.isArray(project.technologies) ? project.technologies.join(", ") : project.technologies || ""} onChange={e => setProject({ ...project, technologies: e.target.value.split(",").map(s => s.trim()).filter(Boolean) })} className="border rounded px-3 py-2" placeholder="Technologies (comma separated)" rows={2} />
        <textarea name="tags" value={Array.isArray(project.tags) ? project.tags.join(", ") : project.tags || ""} onChange={e => setProject({ ...project, tags: e.target.value.split(",").map(s => s.trim()).filter(Boolean) })} className="border rounded px-3 py-2" placeholder="Tags (comma separated)" rows={2} />
        <div className="border rounded px-3 py-2 bg-muted">
          <label className="block font-medium mb-1">Testimonial (JSON: {'{"quote":"...","author":"...","position":"..."}'})</label>
          <textarea name="testimonial" value={typeof project.testimonial === "object" ? JSON.stringify(project.testimonial, null, 2) : project.testimonial || ""} onChange={e => {
            try {
              setProject({ ...project, testimonial: JSON.parse(e.target.value) });
            } catch {
              setProject({ ...project, testimonial: e.target.value });
            }
          }} className="w-full border rounded px-2 py-1 text-xs font-mono" rows={3} />
        </div>
        {error && <div className="text-red-500">{error}</div>}
        <Button type="submit" disabled={saving}>{saving ? "Saving..." : "Save Changes"}</Button>
      </form>
    </div>
  );
} 