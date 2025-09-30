"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Briefcase, CheckCircle, AlertTriangle, FileUp } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";

export default function ApplyPageClient({ slug }: { slug: string }) {
  const [job, setJob] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
 

  useEffect(() => {
    fetch(`/api/jobs?slug=${slug}`)
      .then(res => res.json())
      .then(data => {
        setJob(data[0]);
        setLoading(false);
      });
  }, [slug]);

  async function handleSubmit(e: any) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccess(false);
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const contactAddress = form.contactAddress.value;
    const coverFile = form.cover.files[0];
    const resumeFile = form.resume.files[0];
    if (!coverFile || !resumeFile) {
      setError("Please upload both cover letter and resume.");
      setSubmitting(false);
      return;
    }
    // Upload files
    const upload = async (file: File) => {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/applications/upload", { method: "POST", body: fd });
      if (!res.ok) throw new Error("File upload failed");
      const data = await res.json();
      return data.url;
    };
    let coverLetterUrl = "", resumeUrl = "";
    try {
      coverLetterUrl = await upload(coverFile);
      resumeUrl = await upload(resumeFile);
    } catch (err) {
      setError("File upload failed. Please try again.");
      setSubmitting(false);
      return;
    }
    // Submit application
    const appData = {
      id: crypto.randomUUID(),
      jobId: job.id,
      name,
      email,
      contactAddress,
      coverLetterUrl,
      resumeUrl,
      submittedAt: new Date().toISOString(),
    };
    const res = await fetch("/api/applications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(appData),
    });
    if (res.ok) {
      setSuccess(true);
      form.reset();
    } else {
      const err = await res.json();
      if (res.status === 409 && err.error) {
        setError(err.error);
      } else {
        setError("Failed to submit application. Please try again.");
      }
    }
    setSubmitting(false);
  }

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="bg-white dark:bg-muted rounded-xl shadow-lg p-8 border border-muted-foreground/10">
        <div className="text-center text-lg font-semibold">Loading...</div>
      </div>
    </div>
  );

  if (!job || job.status !== 'active') {
    
    return (

      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <p>The fetched job: {job.title}, status: {job.status}, slug: {job.slug}</p>
        <Briefcase className="w-16 h-16 mx-auto mb-8 style:color:blue-500" />
        <h1 className="text-2xl font-bold mb-4">This position is not accepting applications.</h1>
        <Button asChild>
          <Link href="/job-openings">Back to Open Positions</Link>
        </Button>
      </div>
    );
  }

  if (success) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="bg-white dark:bg-muted rounded-xl shadow-lg p-8 border border-green-500 flex flex-col items-center max-w-md w-full">
        <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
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
      <div className="bg-yellow-50 dark:bg-yellow-100/20 rounded-xl shadow-lg p-8 border border-yellow-400 flex flex-col items-center max-w-md w-full">
        <AlertTriangle className="h-16 w-16 text-yellow-500 mb-4" />
        <h1 className="text-2xl font-bold mb-2 text-center text-yellow-800">Already Applied</h1>
        <p className="mb-4 text-center text-yellow-700">{error}</p>
        <Button asChild variant="outline">
          <Link href="/job-openings">Back to Open Positions</Link>
        </Button>
      </div>
    </div>
  );
  
  return (
    <div className="flex flex-col gap-16 pb-16">
      <section className="w-full py-6 md:py-8 lg:py-12 ">
        <div className="container px-4 md:px-6 max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold mb-2">Apply for {job.title}</h1>
          <p className="mb-8 text-muted-foreground">Fill out the form below to apply for this position.</p>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <Label htmlFor="name" className="block font-medium mb-1">Full Name</Label>
              <Input id="name" name="name" type="text" required className="w-full border rounded px-3 py-2" />
            </div>                   
            <div>
              <Label htmlFor="email" className="block font-medium mb-1">Email Address</Label>
              <Input id="email" name="email" type="email" required className="w-full border rounded px-3 py-2" />
            </div>
            <div>
              <Label htmlFor="contactAddress" className="block font-medium mb-1">Contact Address</Label>
              <Input id="contactAddress" name="contactAddress" type="text" required className="w-full border rounded px-3 py-2" />
            </div>
            <div>
              <Label htmlFor="cover" className="block font-medium mb-1">Upload Cover Letter</Label>
              <Input id="cover" name="cover" type="file" accept=".pdf,.doc,.docx" required className="w-full" />
            </div>
            <div>
              <Label htmlFor="resume" className="block font-medium mb-1">Upload Resume</Label>
              <Input id="resume" name="resume" type="file" accept=".pdf,.doc,.docx" required className="w-full" />
            </div>
            {error && <div className="text-red-600 text-sm">{error}</div>}
            <div className="flex gap-4 mt-6">
              <Button type="submit" disabled={submitting}>{submitting ? "Submitting..." : "Submit Application"}</Button>
              <Button variant="outline" asChild>
                <Link href="/job-openings">Cancel</Link>
              </Button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
