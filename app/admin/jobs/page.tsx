"use client";
import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function AdminJobsPage() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);


  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this job?")) return;
    setDeleting(id);
    try {
      const res = await fetch(`/api/jobs/${id}`, { method: "DELETE" });
      if (res.ok) {
        setJobs(jobs.filter(job => job.id !== id));
      } else {
        setError("Failed to delete job");
      }
    } catch (error) {
      console.error('Error deleting job:', error);
      setError("Failed to delete job");
    } finally {
      setDeleting(null);
    }
  }

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-4">Manage Jobs</h2>
      {error && (
        <Alert className="mb-4 border-red-600 bg-red-100">
          <AlertTitle>Error!</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      <div className="space-y-4">
        {jobs.map(job => (
          <div key={job.id} className="border rounded p-4">
            <h3 className="font-semibold">{job.title}</h3>
            <p className="text-gray-600">{job.jobType} - {job.remuneration}</p>
            <p className="text-gray-600">Posted: {new Date(job.datePosted).toLocaleDateString()}</p>
            <p className="text-gray-600">Closing: {new Date(job.dateClosing).toLocaleDateString()}</p>
            <p className="text-gray-600">Status: {job.status}</p>
            <div className="mt-2">
              <Button asChild className="mr-2">
                <a href={`/admin/edit-job/${job.id}`}>Edit</a>
              </Button>
              <Button 
                variant="destructive" 
                onClick={() => handleDelete(job.id)}
                disabled={deleting === job.id}
              >
                {deleting === job.id ? "Deleting..." : "Delete"}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
} 