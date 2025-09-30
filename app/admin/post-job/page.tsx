"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader } from "lucide-react";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function AdminPostJobPage() {
 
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
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [loggingIn, setLoggingIn] = useState(false);



  function handleChange(e: any) {
    setForm({ ...form, [e.target.name]: e.target.value });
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

  async function handleSubmit(e: any) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const job = {
        ...form,
        requirements: form.requirements.split('\n').filter(Boolean),
        qualifications: form.qualifications.split('\n').filter(Boolean),
        responsibilities: form.responsibilities.split('\n').filter(Boolean),
        id: form.slug || form.title.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
        slug: form.slug || form.title.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
        datePosted: new Date(form.datePosted).toISOString(),
        dateClosing: new Date(form.dateClosing).toISOString(),
      };
      const res = await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(job)
      });
      if (res.ok) {
        setMessage("Job posted!");
        setForm({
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
      } else {
        const error = await res.text();
        setError(error || "Failed to post job");
      }
    } catch (error) {
      console.error('Error posting job:', error);
      setError("Failed to post job");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto mt-10 p-4">
      <h2 className="text-2xl font-bold mb-6">Post a New Job</h2>
      {message && (
        <Alert className="mt-4 border-green-600 bg-green-100">
          <AlertTitle>Success!</AlertTitle>
          <AlertDescription>{message}</AlertDescription>
        </Alert>
      )}
      {error && (
        <Alert className="mt-4 border-red-600 bg-red-100">
          <AlertTitle>Error!</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      <form className="space-y-6" onSubmit={handleSubmit}>
        {/* Basic Information Card */}
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="title">Job Title</Label>
              <Input id="title" name="title" value={form.title} onChange={handleChange} placeholder="Job Title" required />
            </div>
            
            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" name="description" value={form.description} onChange={handleChange} placeholder="Description" required />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="jobType">Job Type</Label>
                <select id="jobType" name="jobType" value={form.jobType} onChange={handleChange} className="border rounded px-3 py-2 w-full">
                  <option>Full-time</option>
                  <option>Part-time</option>
                  <option>Contract</option>
                  <option>Internship</option>
                </select>
              </div>
              
              <div>
                <Label htmlFor="remuneration">Remuneration</Label>
                <Input id="remuneration" name="remuneration" value={form.remuneration} onChange={handleChange} placeholder="Remuneration" required />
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
                <Input id="datePosted" name="datePosted" value={form.datePosted} onChange={handleChange} type="date" required />
              </div>
              
              <div>
                <Label htmlFor="dateClosing">Date Closing</Label>
                <Input id="dateClosing" name="dateClosing" value={form.dateClosing} onChange={handleChange} type="date" required />
              </div>
            </div>
            
            <div>
              <Label htmlFor="status">Status</Label>
              <select id="status" name="status" value={form.status} onChange={handleChange} className="border rounded px-3 py-2 w-full">
                <option value="active">Active</option>
                <option value="filled">Filled</option>
                <option value="closed">Closed</option>
              </select>
            </div>

            <div>
              <Label htmlFor="slug">Job Slug</Label>
              <Input 
                id="slug" 
                name="slug" 
                value={form.slug} 
                onChange={handleChange} 
                placeholder="e.g. senior-full-stack-developer" 
                className="w-full"
              />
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
              value={form.requirements} 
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
              value={form.qualifications} 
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
              value={form.responsibilities} 
              onChange={handleChange} 
              placeholder="Responsibilities (one per line)" 
              className="h-32" 
            />
          </CardContent>
        </Card>
        
        <div className="flex gap-2 justify-end">
          <Button type="submit" disabled={submitting}>
            {submitting ? (
              <>
                <Loader className="mr-2 h-4 w-4 animate-spin" />
                Posting...
              </>
            ) : (
              "Post Job"
            )}
          </Button>
        </div>
      </form>
    </div>
  );
} 