"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import LoadingSpinner from "@/components/LoadingSpinner";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Clock,
  Building2,
  Briefcase,
  DollarSign,
  Calendar,
  Users,
  Heart,
} from "lucide-react";
import { motion } from "framer-motion";

function formatDate(date: string) {
  return new Date(date).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function getTimeRemaining(closingDate: string) {
  const now = new Date();
  const closing = new Date(closingDate);
  const diff = closing.getTime() - now.getTime();

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

  if (days < 0) return "Closed";
  if (days === 0) return `${hours} hours remaining`;
  return `${days} days remaining`;
}

function parseArrayField(field: any): string[] {
  try {
    if (Array.isArray(field)) return field;
    if (typeof field === "string") {
      const parsed = JSON.parse(field);
      return Array.isArray(parsed) ? parsed : [];
    }
    return [];
  } catch (error) {
    console.error("Error parsing field:", error);
    return [];
  }
}

export default function JobDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const [job, setJob] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchJob() {
      const slug = await params.slug;
      try {
        const res = await fetch(`/api/jobs/${slug}`);
        if (res.ok) {
          const data = await res.json();
          setJob(data);
        } else {
          setError("Job not found");
        }
      } catch (error) {
        setError("Failed to load job details");
      } finally {
        setLoading(false);
      }
    }
    fetchJob();
  }, [params.slug]);

  if (loading) return <LoadingSpinner />;
  if (error || !job)
    return (
      <div className="text-center py-8 text-red-500">
        {error || "Job not found"}
      </div>
    );

  const requirements = parseArrayField(job.requirements);
  const qualifications = parseArrayField(job.qualifications);
  const responsibilities = parseArrayField(job.responsibilities);
  const timeRemaining = getTimeRemaining(job.dateClosing);

  return (
    <div className="max-w-5xl mx-auto py-8 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="p-6 mb-8 bg-gradient-to-r from-amber-700 to-yellow-20">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">{job.title}</h1>
              <div className="flex flex-wrap gap-2">
                <Badge variant="default" className="flex items-center gap-1">
                  <Briefcase className="w-4 h-4" />
                  {job.jobType}
                </Badge>
                <Badge variant="default" className="flex items-center gap-1">
                  <DollarSign className="w-4 h-4" />
                  {job.remuneration}
                </Badge>
                <Badge variant="default" className="flex items-center gap-1">
                  <Building2 className="w-4 h-4" />
                  {job.location || "Remote || On-site"}
                </Badge>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Clock className="w-4 h-4" />
              <span
                className={
                  timeRemaining === "Closed" ? "text-red-500" : "text-green-600"
                }
              >
                {timeRemaining}
              </span>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Description</h2>
              <p className="text-gray-600 leading-relaxed">{job.description}</p>
            </Card>

            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Requirements</h2>
              {requirements.length > 0 ? (
                <ul className="space-y-2">
                  {requirements.map((req: string, i: number) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-blue-500">•</span>
                      <span className="text-gray-600">{req}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500 italic">
                  No requirements specified
                </p>
              )}
            </Card>

            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Qualifications</h2>
              {qualifications.length > 0 ? (
                <ul className="space-y-2">
                  {qualifications.map((qual: string, i: number) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-blue-500">•</span>
                      <span className="text-gray-600">{qual}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500 italic">
                  No qualifications specified
                </p>
              )}
            </Card>

            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Responsibilities</h2>
              {responsibilities.length > 0 ? (
                <ul className="space-y-2">
                  {responsibilities.map((resp: string, i: number) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-blue-500">•</span>
                      <span className="text-gray-600">{resp}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500 italic">
                  No responsibilities specified
                </p>
              )}
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="p-6 bg-gradient-to-br from-purple-50 to-pink-50">
              <div className="flex items-center gap-2 mb-4">
                <Users className="w-5 h-5 text-purple-600" />
                <h3 className="font-semibold">Equal Opportunity Employer</h3>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                We are committed to creating a diverse and inclusive workplace.
                We welcome applications from all qualified individuals
                regardless of race, gender, age, religion, disability, or sexual
                orientation.
              </p>
              <div className="flex items-center gap-2 text-sm text-purple-600">
                <Heart className="w-4 h-4" />
                <span>Join our diverse team</span>
              </div>
            </Card>

            <Card className="p-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>Posted: {formatDate(job.datePosted)}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>Closing: {formatDate(job.dateClosing)}</span>
                </div>
              </div>
            </Card>
            {/* Apply Button */}
            <Button
              asChild={!(timeRemaining === "Closed")} // only use Link when open
              className="w-full"
              disabled={timeRemaining === "Closed"}
            >
              {timeRemaining === "Closed" ? (
                <span>Position Closed</span>
              ) : (
                <Link href={`/apply/${job.slug}`}>Apply Now</Link>
              )}
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
