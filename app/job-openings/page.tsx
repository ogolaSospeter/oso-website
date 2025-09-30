"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Briefcase } from "lucide-react";
import LoadingSpinner from "@/components/LoadingSpinner";

function formatDate(date: string) {
  return new Date(date).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function JobOpeningsPage() {
  const router = useRouter();
  const [jobs, setJobs] = useState<any[]>([]);
  const [allJobs, setAllJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [navigating, setNavigating] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchJobs() {
      try {
        const res = await fetch("/api/jobs");
        if (res.ok) {
          const data = await res.json();
          setAllJobs(data);
          setJobs(data.filter((job: any) => job.status === "active"));
        }
      } catch (error) {
        console.error('Error fetching jobs:', error);
        setError("Failed to load jobs.");
      } finally {
        setLoading(false);
      }
    }
    fetchJobs();
  }, []);

  const handleViewDetails = (slug: string) => {
    setNavigating(true);
    router.push(`/job-openings/${slug}`);
  };

  if (loading || navigating) {
    return <LoadingSpinner />;
  }

  return (
    <div className="flex flex-col gap-16 pb-16">
      <section className="w-full py-1 md:py-2 lg:py-8 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                Open Positions
              </h1>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                Explore our current job openings and join our growing team.
              </p>
            </div>
          </div>
          {error ? (
            <div className="text-center text-red-500 py-12">{error}</div>
          ) : jobs.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24">
              <Briefcase className="h-16 w-16 text-yellow-500 mb-4" />
              <h2 className="text-2xl font-bold mb-2">No Open Positions</h2>
              <p className="text-muted-foreground mb-4">
                We&apos;re not hiring at the moment, but please check back soon
                or follow us for updates!
              </p>
              <Button asChild>
                <Link href="/careers">Learn More About Working With Us</Link>
              </Button>
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {jobs.map((job) => (
                <div
                  key={job.slug}
                  className="flex flex-col border rounded-lg bg-background p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-xl font-bold">{job.title}</h2>
                    <Badge
                      variant="default"
                      className="bg-green-600 text-white"
                    >
                      {job.status}
                    </Badge>
                  </div>
                  <div className="text-muted-foreground text-sm mb-2">
                    <span>Posted: {formatDate(job.datePosted)}</span>
                    <span className="mx-2">|</span>
                    <span>Closes: {formatDate(job.dateClosing)}</span>
                  </div>
                  <div className="mb-4 text-muted-foreground text-sm line-clamp-3">
                    {job.description}
                  </div>
                  <div className="flex-1" />

                  <Button onClick={() => handleViewDetails(job.slug)}>
                    View Details
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Closed/Filled Jobs Section */}
      <section className="w-full py-1 md:py-1 lg:py-1 bg-muted/20">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold tracking-tighter sm:text-4xl text-gray-500">
                Closed & Filled Positions
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-lg/relaxed">
                These positions have been filled or are no longer accepting
                applications.
              </p>
            </div>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {allJobs.filter(
              (job: any) => job.status === "closed" || job.status === "filled"
            ).length === 0 ? (
              <div className="col-span-full text-center text-gray-400 py-12">
                No closed or filled positions to display.
              </div>
            ) : (
              allJobs
                .filter(
                  (job: any) =>
                    job.status === "closed" || job.status === "filled"
                )
                .map((job: any) => (
                  <div
                    key={job.slug}
                    className="flex flex-col border rounded-lg bg-gray-100 p-6 shadow-sm opacity-60 cursor-not-allowed grayscale"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h2 className="text-xl font-bold text-gray-500">
                        {job.title}
                      </h2>
                      <Badge
                        variant="secondary"
                        className="bg-gray-400 text-white"
                      >
                        {job.status === "closed" ? "Closed" : "Filled"}
                      </Badge>
                    </div>
                    <div className="text-gray-400 text-sm mb-2">
                      <span>Posted: {formatDate(job.datePosted)}</span>
                      <span className="mx-2">|</span>
                      <span>Closed: {formatDate(job.dateClosing)}</span>
                    </div>
                    <div className="mb-4 text-gray-400 text-sm line-clamp-3">
                      {job.description}
                    </div>
                    <div className="flex-1" />
                    <Button
                      disabled
                      className="mt-2 opacity-70 cursor-not-allowed"
                    >
                      Position Closed
                    </Button>
                  </div>
                ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
