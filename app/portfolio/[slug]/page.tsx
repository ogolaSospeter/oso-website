"use client";

import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import LoadingSpinner from "@/components/LoadingSpinner";

export default function ProjectPage() {
  const params = useParams();
  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!params?.slug) return;
    fetch(`/api/projects?slug=${params?.slug}`)
      .then(res => res.json())
      .then(data => {
        setProject(data[0]);
        setLoading(false);
      });
  }, [params?.slug]);

  if (loading) return <LoadingSpinner />;
  if (!project) return <div>Project not found.</div>;

  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Section */}
      <section className="w-full py-6 md:py-8 lg:py-12 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <Link
                href="/portfolio"
                className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary"
              >
                <ArrowLeft className="mr-1 h-4 w-4" />
                Back to Portfolio
              </Link>
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">{project.title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
                <div className="flex items-center">
                  <Tag className="mr-2 h-4 w-4" />
                  <span>{project.category}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Content */}
      <section className="w-full py-6 md:py-8 lg:py-12">
        <div className="container px-4 md:px-6">
          <div className="grid gap-10 lg:grid-cols-3 lg:gap-12">
            <div className="lg:col-span-2 space-y-10">
              <Image
                src={project.image || "/placeholder.jpg?height=300&width=300"}
                alt={project.title}
                width={500}
                height={500}
                className="rounded-lg object-cover w-full h-[400px]"
              />

              <div className="space-y-6">
                <h2 className="text-3xl font-bold">Overview</h2>
                <p className="text-muted-foreground text-lg">
                  {project.description}
                </p>
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-muted rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4">Project Details</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground">Category</h4>
                    <p>{project.category}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground">Order Index</h4>
                    <p>{project.orderIndex}</p>
                  </div>
                </div>
              </div>

              <div className="bg-muted rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4">Ready to Start Your Project?</h3>
                <p className="text-muted-foreground mb-4">
                  Let's discuss how OSO SOFTNOVA SOLUTIONS can help bring your vision to life.
                </p>
                <Button className="w-full" asChild>
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-6 md:py-8 lg:py-12 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Let's Build Something Amazing Together
              </h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
                Ready to transform your business with innovative technology solutions?
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button size="lg" asChild>
                <Link href="/contact">Start Your Project</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/services">Explore Our Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
