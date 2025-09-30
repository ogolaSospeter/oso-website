"use client";
import { useState, useEffect } from "react";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircleIcon, CircleCheckIcon, Loader } from "lucide-react";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function EditJobsPage() {
  const {user } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [jobs, setJobs] = useState<any[]>([]);
  const [editingJob, setEditingJob] = useState<any>(null);
  const [editForm, setEditForm] = useState({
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
  const [saving, setSaving] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchJobs();
    }
  }, [user]);

  async function fetchJobs() {
    setLoading(true);
    const res = await fetch("/api/jobs");
    if (res.ok) {
      const data = await res.json();
      setJobs(data);
      setLoading(false);
    }
  }

  function handleChange(e: any) {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  }

  function parseArrayField(field: any): string[] {
    try {
      if (Array.isArray(field)) {
        return field;
      }
      if (typeof field === 'string') {
        const parsed = JSON.parse(field);
        return Array.isArray(parsed) ? parsed : [];
      }
      return [];
    } catch (error) {
      console.error('Error parsing field:', error);
      return [];
    }
  }

  function handleEdit(job: any) {
    setEditingJob(job);
    setEditForm({
      ...job,
      datePosted: job.datePosted ? new Date(job.datePosted).toISOString().split('T')[0] : '',
      dateClosing: job.dateClosing ? new Date(job.dateClosing).toISOString().split('T')[0] : '',
      requirements: parseArrayField(job.requirements).join('\n'),
      qualifications: parseArrayField(job.qualifications).join('\n'),
      responsibilities: parseArrayField(job.responsibilities).join('\n'),
    });
  }

  async function handleSubmit(e: any) {
    e.preventDefault();
    setSaving(true);
    try {
      const job = {
        ...editForm,
        requirements: editForm.requirements.split('\n').filter(Boolean),
        qualifications: editForm.qualifications.split('\n').filter(Boolean),
        responsibilities: editForm.responsibilities.split('\n').filter(Boolean),
        datePosted: new Date(editForm.datePosted).toISOString(),
        dateClosing: new Date(editForm.dateClosing).toISOString(),
      };
      const res = await fetch(`/api/jobs/${editingJob.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(job)
      });
      if (res.ok) {
        setMessage("Job updated!");
        setEditingJob(null);
        fetchJobs();
      } else {
        const error = await res.text();
        setError(`Failed to update job: ${error}`);
      }
    } catch (err) {
      setError(`Failed to update job on error: ${err}`);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (confirm("Are you sure you want to delete this job?")) {
      const res = await fetch(`/api/jobs/${id}`, {
        method: "DELETE"
      });
      if (res.ok) {
        setMessage("Job deleted!");
        fetchJobs();
      } else {
        setError("Failed to delete job.");
      }
    }
  }

  return (
    <div className="max-w-4xl mx-auto mt-10 p-4">
      {message && (
        <Alert className="mt-10 border-green-600 bg-green-900 w-max-md">
          <CircleCheckIcon className="h-6 w-6 text-green-500" />
          <AlertTitle>Success!</AlertTitle>
          <AlertDescription>{message}</AlertDescription>
          <Button variant="link" className="ml-4 text-white" onClick={() => setMessage("")}>
            Dismiss
          </Button>

        </Alert>
      )}
      {error && (
        <Alert className="mt-4 border-red-600 bg-red-750">
          <AlertTitle>Error!</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      <h2 className="text-2xl font-bold mb-6">Edit Jobs</h2>
      {editingJob ? (
        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Basic Information Card */}
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="title">Job Title</Label>
                <Input id="title" name="title" value={editForm.title} onChange={handleChange} placeholder="Job Title" required />
              </div>
              
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" name="description" value={editForm.description} onChange={handleChange} placeholder="Description" required />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="jobType">Job Type</Label>
                  <select id="jobType" name="jobType" value={editForm.jobType} onChange={handleChange} className="border rounded px-3 py-2 w-full">
                    <option>Full-time</option>
                    <option>Part-time</option>
                    <option>Contract</option>
                    <option>Internship</option>
                  </select>
                </div>
                
                <div>
                  <Label htmlFor="remuneration">Remuneration</Label>
                  <Input id="remuneration" name="remuneration" value={editForm.remuneration} onChange={handleChange} placeholder="Remuneration" required />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Dates and Status Card */}
          <Card>
            <CardHeader>
              <CardTitle>Dates and Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="datePosted">Date Posted</Label>
                  <Input id="datePosted" name="datePosted" value={editForm.datePosted} onChange={handleChange} type="date" required />
                </div>
                
                <div>
                  <Label htmlFor="dateClosing">Date Closing</Label>
                  <Input id="dateClosing" name="dateClosing" value={editForm.dateClosing} onChange={handleChange} type="date" required />
                </div>
              </div>
              
              <div>
                <Label htmlFor="status">Status</Label>
                <select id="status" name="status" value={editForm.status} onChange={handleChange} className="border rounded px-3 py-2 w-full">
                  <option value="active">Active</option>
                  <option value="filled">Filled</option>
                  <option value="closed">Closed</option>
                  <option value="pending">Pending</option>
                </select>
              </div>
            </CardContent>
          </Card>

          {/* Requirements Card */}
          <Card>
            <CardHeader>
              <CardTitle>Requirements</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea 
                id="requirements"
                name="requirements" 
                value={editForm.requirements} 
                onChange={handleChange} 
                placeholder="Requirements (one per line)" 
                className="h-32" 
              />
            </CardContent>
          </Card>

          {/* Qualifications Card */}
          <Card>
            <CardHeader>
              <CardTitle>Qualifications</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea 
                id="qualifications"
                name="qualifications" 
                value={editForm.qualifications} 
                onChange={handleChange} 
                placeholder="Qualifications (one per line)" 
                className="h-32" 
              />
            </CardContent>
          </Card>

          {/* Responsibilities Card */}
          <Card>
            <CardHeader>
              <CardTitle>Responsibilities</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea 
                id="responsibilities"
                name="responsibilities" 
                value={editForm.responsibilities} 
                onChange={handleChange} 
                placeholder="Responsibilities (one per line)" 
                className="h-32" 
              />
            </CardContent>
          </Card>
          
          <div className="flex gap-2 justify-end">
            <Button type="button" variant="outline" onClick={() => setEditingJob(null)}>
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? (
                <>
                  <Loader className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                "Save Changes"
              )}
            </Button>
          </div>
        </form>
      ) : (
        <div className="space-y-4">
          {jobs.map(job => (
            <Card key={job.id}>
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-semibold">{job.title}</h3>
                    <p className="text-sm text-muted-foreground">{job.jobType} - {job.remuneration}</p>
                    <p className="text-sm text-muted-foreground">Posted: {new Date(job.datePosted).toLocaleDateString()}</p>
                    <p className="text-sm text-muted-foreground">Closing: {new Date(job.dateClosing).toLocaleDateString()}</p>
                    <p className="text-sm text-muted-foreground">Status: {job.status}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={() => handleEdit(job)}>
                      Edit
                    </Button>
                    <Button variant="destructive" onClick={() => handleDelete(job.id)}>
                      Delete
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
} 