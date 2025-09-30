"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import LoadingSpinner from "@/components/LoadingSpinner";
import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle, CheckCircle, FileUp } from "lucide-react";
import Link from "next/link";

interface ApplyPageProps {
  slug: string;
}

export default function ApplyPageClient({ slug }: ApplyPageProps) {
  const router = useRouter();
  const [job, setJob] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    resume: null as File | null,
    coverLetter: null as File | null,
  });

  useEffect(() => {
    async function fetchJob() {
      try {
        const res = await fetch(`/api/jobs/${slug}`);
        if (res.ok) {
          const data = await res.json();
          setJob(data);
        } else {
          setError("Job not found");
        }
      } catch (error) {
        console.error('Error fetching job:', error);
        setError("Failed to load job details");
      } finally {
        setLoading(false);
      }
    }
    fetchJob();
  }, [slug]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>, field: 'resume' | 'coverLetter') {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      if (!validTypes.includes(file.type)) {
        setError(`Please upload a PDF or Word document for your ${field === 'resume' ? 'resume' : 'cover letter'}`);
        return;
      }
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError(`File size should be less than 5MB for ${field === 'resume' ? 'resume' : 'cover letter'}`);
        return;
      }
      setForm({ ...form, [field]: file });
      setError("");
    }
  }
  async function handleSubmit(e: any) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccess(false);
  
    const form = e.target as HTMLFormElement;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const contactAddress = form.phone.value.trim();
    const coverFile = form.coverLetter.files?.[0];
    const resumeFile = form.resume.files?.[0];
  
    if (!coverFile || !resumeFile) {
      setError("Please upload both cover letter and resume.");
      setSubmitting(false);
      return;
    }
  
    // ✅ Check if already applied
    try {
      const checkRes = await fetch("/api/applications/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobId: job.id, email, contactAddress }),
      });
  
      const checkData = await checkRes.json();
      if (checkData.alreadyApplied) {
        setError("You have already applied for this job using this email or phone.");
        setSubmitting(false);
        return;
      }
    } catch (err) {
      console.error('Error during duplicate check:', err);
      setError("Could not validate application. Please try again.");
      setSubmitting(false);
      return;
    }
  
    // ✅ Upload files
    const upload = async (file: File, filename: string) => {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("name", filename);
  
      const res = await fetch("/api/applications/upload", {
        method: "POST",
        body: fd,
        headers: {
          "Accept": "application/json",
        },
      });
      if (!res.ok) throw new Error("File upload failed with error: " + (await res.text()));
  
      const data = await res.json();
      return data.url;
    };
  
    let resumeUrl = "", coverLetterUrl = "";
  
    try {
      resumeUrl = await upload(resumeFile, name);
      coverLetterUrl = await upload(coverFile, name);
    } catch (err) {
      console.error('Upload error:', err);
      setError("File upload failed. Please try again.");
      setSubmitting(false);
      return;
    }
  
    // ✅ Submit application data
    const appData = {
      id: crypto.randomUUID(),
      jobId: job.id,
      name,
      email,
      contactAddress,
      resumeUrl,
      coverLetterUrl,
      submittedAt: new Date().toISOString(),
    };
  
    try {
      const submitRes = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(appData),
      });
  
      const submitResult = await submitRes.json();
      if (!submitRes.ok) throw new Error(submitResult.error || "Submission failed");
  
      setSuccess(true);
      form.reset();
    } catch (err) {
      console.error('Submit error:', err);
      setError("Failed to submit application. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }


  if (loading) {
    return <LoadingSpinner />;
  }

  if (success) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="bg-white dark:bg-muted rounded-xl shadow-lg p-6 sm:p-8 border border-green-500 flex flex-col items-center w-full max-w-sm sm:max-w-md overflow-hidden">
      <CheckCircle className="w-12 h-12 sm:w-16 sm:h-16 text-green-500 mb-4" />
      <h1 className="text-2xl font-bold mb-2 text-center">Application Submitted!</h1>
        <p className="mb-2 text-center">Thank you for applying for <b>{job.title} Role</b>.</p>
        <p className="mb-4 text-center text-green-700">Your application has been received. Our team will review your submission and you can expect to hear from us once the review is complete.</p>
        <Button asChild>
          <Link href="/job-openings">Back to Open Positions</Link>
        </Button>
      </div>
    </div>
  );

  if (error && error.includes('already applied')) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="bg-yellow-50 dark:bg-yellow-100/20 rounded-xl shadow-lg p-8 border border-yellow-400 flex flex-col items-center max-w-md w-full overflow-hidden">
      <AlertTriangle className="w-12 h-12 sm:w-16 sm:h-16 text-yellow-500 mb-4" />
      <h1 className="text-2xl font-bold mb-2 text-center text-yellow-800">Already Applied</h1>
        <p className="mb-4 text-center text-yellow-700">{error}</p>
        <p className="mb-4 text-center">You can only apply once for a job. If you need to update your application, please contact us directly.</p>
        <Button asChild variant="outline">
          <Link href="/job-openings">Back to Open Positions</Link>
        </Button>
      </div>
    </div>
  );

  if(error) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="bg-red-50 dark:bg-red-100/20 rounded-xl shadow-lg p-8 border border-red-400 flex flex-col items-center max-w-md w-full overflow-hidden">
        <AlertTriangle className="w-12 h-12 sm:w-16 sm:h-16 text-red-500 mb-4" />
        <h1 className="text-2xl font-bold mb-2 text-center text-red-800">Application Error</h1>
        <p className="mb-4 text-center text-red-700">{error}</p>
        <Button asChild variant="outline">
          <Link href="/job-openings">Back to Open Positions</Link>
        </Button>
      </div>
    </div>
  );

  return (
    <div className="container py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Apply for {job.title}</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Personal Information */}
            <Card>
              <CardContent className="pt-6">
                <h2 className="text-xl font-semibold mb-4">Personal Information</h2>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      className="mt-1"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Documents */}
            <Card>
              <CardContent className="pt-6">
                <h2 className="text-xl font-semibold mb-4">Documents</h2>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="resume">Resume</Label>
                    <div className="mt-1">
                      <Input
                        id="resume"
                        name="resume"
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={(e) => handleFileChange(e, 'resume')}
                        required
                        className="hidden"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        className="w-full"
                        onClick={() => document.getElementById('resume')?.click()}
                      >
                        <FileUp className="mr-2 h-4 w-4" />
                        {form.resume ? form.resume.name : 'Upload Resume (PDF/DOC)'}
                      </Button>
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="coverLetter">Cover Letter</Label>
                    <div className="mt-1">
                      <Input
                        id="coverLetter"
                        name="coverLetter"
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={(e) => handleFileChange(e, 'coverLetter')}
                        required
                        className="hidden"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        className="w-full"
                        onClick={() => document.getElementById('coverLetter')?.click()}
                      >
                        <FileUp className="mr-2 h-4 w-4" />
                        {form.coverLetter ? form.coverLetter.name : 'Upload Cover Letter (PDF/DOC)'}
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-center">
            <Button type="submit" size="lg" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Application"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}