"use client";
import { useState, useEffect } from "react";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import LoadingSpinner from "@/components/LoadingSpinner";
import { useRouter } from "next/router";

export default function AdminEditJobPage({ params }: { params: { id: string } }) {
  const { user } = useAuth();
  const [job, setJob] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    jobType: "Full-time",
    remuneration: "",
    datePosted: "",
    dateClosing: "",
    status: "active",
    requirements: "",
    qualifications: "",
    responsibilities: "",
    slug: "",
    id: ""
  });

  useEffect(() => {
    if (user) {
      fetchJob();
    }
  }, [user, params.id]);

  async function fetchJob() {
    try {
      const res = await fetch(`/api/jobs/${params.id}`);
      if (res.ok) {
        const data = await res.json();
        setJob(data);
        setForm({
          ...data,
          requirements: Array.isArray(data.requirements) ? data.requirements.join('\n') : data.requirements,
          qualifications: Array.isArray(data.qualifications) ? data.qualifications.join('\n') : data.qualifications,
          responsibilities: Array.isArray(data.responsibilities) ? data.responsibilities.join('\n') : data.responsibilities,
          datePosted: new Date(data.datePosted).toISOString().split('T')[0],
          dateClosing: new Date(data.dateClosing).toISOString().split('T')[0],
        });
      } else {
        setError("Failed to fetch job");
      }
    } catch (error) {
      console.error('Error fetching job:', error);
      setError("Failed to fetch job");
    } finally {
      setLoading(false);
    }
  }

  function handleChange(e: any) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: any) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const jobData = {
        ...form,
        requirements: form.requirements.split('\n').filter(Boolean),
        qualifications: form.qualifications.split('\n').filter(Boolean),
        responsibilities: form.responsibilities.split('\n').filter(Boolean),
        datePosted: new Date(form.datePosted).toISOString(),
        dateClosing: new Date(form.dateClosing).toISOString(),
      };
      const res = await fetch(`/api/jobs/${params.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(jobData)
      });
      if (res.ok) {
        window.location.href = "/admin/jobs";
      } else {
        const error = await res.text();
        setError(error || "Failed to update job");
      }
    } catch (error) {
      console.error('Error updating job:', error);
      setError("Failed to update job");
    } finally {
      setSubmitting(false);
    }
  }

  if (!user) {
    router.push("/admin/");
  }

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!job) {
    return <div className="text-center py-8 text-red-500">Job not found</div>;
  }

  return (
    <div className="max-w-xl mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-4">Edit Job</h2>
      {error && (
        <Alert className="mb-4 border-red-600 bg-red-100">
          <AlertTitle>Error!</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      <form className="space-y-4" onSubmit={handleSubmit}>
        <input name="title" value={form.title} onChange={handleChange} placeholder="Job Title" className="border rounded px-3 py-2 w-full" required />
        <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" className="border rounded px-3 py-2 w-full" required />
        <select name="jobType" value={form.jobType} onChange={handleChange} className="border rounded px-3 py-2 w-full">
          <option>Full-time</option>
          <option>Part-time</option>
          <option>Contract</option>
          <option>Internship</option>
        </select>
        <input name="remuneration" value={form.remuneration} onChange={handleChange} placeholder="Remuneration" className="border rounded px-3 py-2 w-full" required />
        <input name="datePosted" value={form.datePosted} onChange={handleChange} className="border rounded px-3 py-2 w-full" type="date" required />
        <input name="dateClosing" value={form.dateClosing} onChange={handleChange} className="border rounded px-3 py-2 w-full" type="date" required />
        <textarea 
          name="requirements" 
          value={form.requirements} 
          onChange={handleChange} 
          placeholder="Requirements (one per line)" 
          className="border rounded px-3 py-2 w-full h-32" 
        />
        <textarea 
          name="qualifications" 
          value={form.qualifications} 
          onChange={handleChange} 
          placeholder="Qualifications (one per line)" 
          className="border rounded px-3 py-2 w-full h-32" 
        />
        <textarea 
          name="responsibilities" 
          value={form.responsibilities} 
          onChange={handleChange} 
          placeholder="Responsibilities (one per line)" 
          className="border rounded px-3 py-2 w-full h-32" 
        />
        <select name="status" value={form.status} onChange={handleChange} className="border rounded px-3 py-2 w-full">
          <option value="active">Active</option>
          <option value="filled">Filled</option>
          <option value="closed">Closed</option>
          <option value="pending">Pending</option>
        </select>
        <input name="slug" value={form.slug} onChange={handleChange} placeholder="e.g. senior-full-stack-developer" className="border rounded px-3 py-2 w-full" />
        <Button type="submit" disabled={submitting}>
          {submitting ? "Saving..." : "Save Changes"}
        </Button>
      </form>
    </div>
  );
} 