"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/projects")
      .then(res => res.json())
      .then(data => {
        setProjects(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <LoadingSpinner />;  

  return (
    <div className="max-w-5xl mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-6">All Projects</h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map(project => (
          <div key={project.id} className="bg-white dark:bg-muted rounded-xl shadow p-4 border flex flex-col gap-2">
            <Image src={project.image} alt={project.title} width={200} height={120} className="rounded object-contain mb-2" />
            <div className="font-bold text-lg">{project.title}</div>
            <div className="text-sm text-muted-foreground mb-2">{project.category}</div>
            <div className="text-xs text-muted-foreground mb-2">{project.description}</div>
            <div className="flex gap-2 mt-auto">
              <Button asChild size="sm" variant="outline">
                <Link href={`/portfolio/${project.slug}`}>View</Link>
              </Button>
              <Button asChild size="sm" variant="secondary">
                <Link href={`/admin/projects/edit/${project.id}`}>Edit</Link>
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
} 