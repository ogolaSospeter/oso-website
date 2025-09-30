"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Loader, Mail, Phone, Calendar, FileText, User } from "lucide-react";
import LoadingSpinner from "@/components/LoadingSpinner";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";

export default function AdminApplicationsPage() {
  const { user} = useAuth();
  const [applications, setApplications] = useState<any[]>([]);
  const [jobs, setJobs] = useState<any[]>([]);
  const [selectedJob, setSelectedJob] = useState<string>("all");
  const [selectedApplication, setSelectedApplication] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [loadingApplications, setLoadingApplications] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter()

  useEffect(() => {
    if (user) {
      fetchJobs();
      fetchApplications();
    }
  }, [user]);

  async function fetchJobs() {
    try {
      const res = await fetch("/api/jobs");
      if (res.ok) {
        const data = await res.json();
        setJobs(data);
      }
    } catch (error) {
      console.error('Error fetching jobs:', error);
    }
  }

  async function fetchApplications() {
    setLoadingApplications(true);
    try {
      const res = await fetch("/api/applications");
      console.log('Fetching applications from API');
     
      if (res.ok) {
        const data = await res.json();
        console.log('Applications fetched:', data);
        setApplications(data.applications || []);
      } else {
        setError("Failed to fetch applications");
      }
    } catch (error) {
      console.error('Error fetching applications:', error);
      setError("Failed to fetch applications");
    } finally {
      setLoading(false);
      setLoadingApplications(false);
    }
  }

  async function handleJobChange(jobId: string) {
    setSelectedJob(jobId);
    setLoadingApplications(true);
    try {
      const res = await fetch("/api/applications");
      if (res.ok) {
        const data = await res.json();
        console.log("API data:", data);
        console.log("Array.isArray(applications):", Array.isArray(applications));

        setApplications(data.applications || []);

      } else {
        setError("Failed to fetch applications");
      }
    } catch (error) {
      console.error('Error fetching applications:', error);
      setError("Failed to fetch applications");
    } finally {
      setLoadingApplications(false);
    }
  }

  useEffect(() => {
    if (!user) {
      router.push("/admin/");
    }
  }, [user]);
  

  if (loading) {
    return <LoadingSpinner />;
  }

  const filteredApplications = selectedJob === "all"
    ? applications
    : applications.filter(app => app.jobId === selectedJob);

  return (
    <div className="max-w-6xl mx-auto mt-10 p-4">
      <h2 className="text-2xl font-bold mb-6">Job Applications</h2>
      {error && (
        <Alert className="mb-4 border-red-600 bg-red-100">
          <AlertTitle>Error!</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="mb-6">
        <Select value={selectedJob} onValueChange={handleJobChange}>
          <SelectTrigger className="w-[300px]">
            <SelectValue placeholder="Select a job" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Jobs</SelectItem>
            {jobs.map(job => (
              <SelectItem key={job.id} value={job.id}>
                {job.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {loadingApplications ? (
        <div className="flex justify-center items-center py-8">
          <Loader className="h-8 w-8 animate-spin" />
        </div>
      ) : filteredApplications.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          No applications found for this job.
        </div>
      ) : (
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredApplications.map(app => (
            <Card key={app.id} className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setSelectedApplication(app)}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-lg mb-2">{app.name}</h3>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4" />
                        {app.email}
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4" />
                        {app.contactAddress}
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        {new Date(app.submittedAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
              <Badge variant="outline" className="text-xs font-medium text-muted-foreground green-600">
                {app.jobId}</Badge>

              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={!!selectedApplication} onOpenChange={() => setSelectedApplication(null)}>
        <DialogContent className="max-w-3xl">
          {selectedApplication && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  {selectedApplication.name}
                </DialogTitle>
              </DialogHeader>
              <div className="grid gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Contact Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      <span>{selectedApplication.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      <span>{selectedApplication.contactAddress}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>Applied on {new Date(selectedApplication.submittedAt).toLocaleDateString()}</span>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <div className="text-sm text-muted-foreground">
                      <span className="font-medium">Job ID:</span> {selectedApplication.jobId}
                    </div>
                  </CardFooter>
                </Card>
                <div className="flex gap-2 justify-center">
                  <Card>
                  <CardHeader>
                    <CardTitle>Resume/CV</CardTitle>
                  </CardHeader>
                  <CardContent>
                  <Button variant="outline" className="flex-1" asChild>
                    <a href={selectedApplication.resumeUrl} target="_blank" rel="noopener noreferrer">
                      <FileText className="h-4 w-4 mr-2" />
                      View Resume/cv
                    </a>
                  </Button>
                  </CardContent>
                </Card>
                  <Card>
                  <CardHeader>
                    <CardTitle>Cover Letter</CardTitle>
                  </CardHeader>
                  <CardContent>
                  <Button variant="outline" className="flex-1" asChild>
                    <a href={selectedApplication.coverLetterUrl} target="_blank" rel="noopener noreferrer">
                      <FileText className="h-4 w-4 mr-2" />
                      View Cover Letter
                    </a>
                  </Button>
                  </CardContent>
                </Card>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function DocumentPreview({ url, title, onClose }: { url: string, title: string, onClose: () => void }) {
  const isPDF = url.toLowerCase().endsWith('.pdf');
  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center">
      <div className="bg-white dark:bg-muted rounded-lg shadow-lg p-6 max-w-2xl w-full relative">
        <button onClick={onClose} className="absolute top-2 right-2 text-lg font-bold">&times;</button>
        <h2 className="text-xl font-bold mb-4">{title}</h2>
        {isPDF ? (
          <iframe src={url} className="w-full h-[60vh] border rounded mb-4" />
        ) : (
          <div className="mb-4 text-yellow-700 bg-yellow-50 border border-yellow-300 rounded p-4 text-center">
            Preview is only available for PDF files. Please download to view this document.
          </div>
        )}
        <div className="flex justify-end gap-2">
          <a href={url} download target="_blank" rel="noopener noreferrer">
            <Button variant="outline">Download</Button>
          </a>
        </div>
      </div>
    </div>
  );
}

function ApplicationsList({ jobId }: { jobId: string }) {
  const [applications, setApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [preview, setPreview] = useState<{ url: string, title: string } | null>(null);

  useEffect(() => {
    fetch(`/api/applications`)
      .then(res => res.json())
      .then(data => {
        setApplications(data.filter((a: any) => a.jobId === jobId));
        setLoading(false);
      });
  }, [jobId]);

  if (loading) return <LoadingSpinner />;  
  if (applications.length === 0) {
    return <div className="text-muted-foreground">No applications for this role yet.</div>;
  }
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {applications.map(app => (
        <div key={app.id} className="bg-white dark:bg-muted rounded-xl shadow p-6 border flex flex-col gap-2">
          <div className="font-bold text-lg mb-1">{app.name}</div>
          <div><span className="font-medium">Email:</span> {app.email}</div>
          <div><span className="font-medium">Contact Address:</span> {app.contactAddress}</div>
          <div><span className="font-medium">Submitted:</span> {app.submittedAt}</div>
          <div className="flex gap-2 mt-2">
            <Button size="sm" variant="outline" onClick={() => setPreview({ url: app.resumeUrl, title: `${app.name} - Resume` })}>View Resume</Button>
            <Button size="sm" variant="outline" onClick={() => setPreview({ url: app.coverLetterUrl, title: `${app.name} - Cover Letter` })}>View Cover Letter</Button>
          </div>
        </div>
      ))}
      {preview && <DocumentPreview url={preview.url} title={preview.title} onClose={() => setPreview(null)} />}
    </div>
  );
} 