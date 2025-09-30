"use client";
import { use, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Check, CheckCircle, ChevronRight, Download, ArrowRight, Loader } from "lucide-react";
import LoadingSpinner from "@/components/LoadingSpinner";
import { motion } from "framer-motion";
import { withLoading } from "@/app/components/withLoading";

export default function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const [service, setService] = useState<any>(null);
  const [relatedServices, setRelatedServices] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [serviceRes, relatedRes] = await Promise.all([
          fetch(`/api/services/${resolvedParams.slug}`),
          fetch(`/api/services?relatedTo=${resolvedParams.slug}&limit=3`)
        ]);

        if (!serviceRes.ok) {
          throw new Error("Service not found");
        }

        const serviceData = await serviceRes.json();
        const relatedData = await relatedRes.json();

        const parsedService = {
          ...serviceData,
          benefits: Array.isArray(serviceData.benefits) ? serviceData.benefits : [],
          process: Array.isArray(serviceData.process) ? serviceData.process : [],
          technologies: Array.isArray(serviceData.technologies) ? serviceData.technologies : []
        };

        setService(parsedService);
        setRelatedServices(relatedData);
      } catch (error) {
        console.error('Error fetching service:', error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, [resolvedParams.slug]);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (!service) {
    return (
      <div className="container py-8">
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
          <h1 className="text-2xl font-bold mb-4">Service Not Found</h1>
          <p className="text-muted-foreground mb-6">The service you're looking for doesn't exist or has been removed.</p>
          <Button asChild>
            <Link href="/services">View All Services</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Button variant="ghost" className="mb-6" asChild>
          <Link href="/services" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
                Back to Services
              </Link>
        </Button>

        {/* Service Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">{service.title}</h1>
          <p className="text-muted-foreground">{service.description}</p>
            </div>

        {/* Service Image */}
        {service.image && (
          <div className="mb-8">
            <Image
              src={service.image || service.icon}
              alt={service.title}
              width={600}
              height={600}
              //make the image have well rounded corners and contain it in a box
              style={{ borderRadius: '0.9rem' }}
              priority
              className="rounded-lg object-fit w-full h-[400px]"
            />
          </div>
        )}

        {/* Benefits */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Benefits</CardTitle>
          </CardHeader>
          <CardContent>
                <ul className="space-y-2">
              {service.benefits.map((benefit: string, index: number) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-primary mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
          </CardContent>
        </Card>

        {/* Process */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Our Process</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {service.process.map((step: string, index: number) => (
                <li key={index} className="flex items-start gap-4">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold">
                  {index + 1}
                </div>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

      {/* Technologies */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Technologies We Use</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {service.technologies.map((tech: string, index: number) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-muted rounded-full text-sm"
                >
                {tech}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>

      {/* Related Services */}
        {relatedServices.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Related Services</h2>
            <div className="grid gap-4 md:grid-cols-3">
              {relatedServices.map((relatedService) => (
                <Card key={relatedService.id}>
                  <CardHeader className="flex justify-center">
                   <Image src={relatedService.icon} alt={relatedService.title} width={50} height={50} className="mx-auto"/>
                  </CardHeader>
                  <CardContent>
                  <CardTitle>{relatedService.title}</CardTitle>
                  <CardDescription>{relatedService.description}</CardDescription>
                  </CardContent>
                  <CardFooter className="justify-center">
                  <Button variant="outline" asChild className="w-full">
                      <Link href={`/services/${relatedService.slug}`}>
                        Learn More
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="flex justify-center">
          <Button size="lg" asChild>
            <Link href="/contact" className="flex items-center gap-2">
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>
                  </Button>
        </div>
      </div>
    </div>
  );
}
