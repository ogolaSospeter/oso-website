"use client";

import Link from "next/link"
import Image from "next/image"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import LoadingSpinner from "@/components/LoadingSpinner";

export default function PortfolioPage() {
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

  if (loading) return LoadingSpinner();

  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Section */}
      <section className="w-full py-6 md:py-8 lg:py-12 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Our Projects</h1>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                Explore our successful projects and see how we've helped businesses achieve their goals
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Tabs */}
      <section className="w-full py-6 md:py-8 lg:py-12">
        <div className="container px-4 md:px-6">
          <Tabs defaultValue="all" className="w-full">
            <div className="flex justify-center mb-8">
              <TabsList>
                <TabsTrigger value="all">All Projects</TabsTrigger>
                <TabsTrigger value="web">Web Development</TabsTrigger>
                <TabsTrigger value="mobile">Mobile Apps</TabsTrigger>
                <TabsTrigger value="enterprise">Enterprise Solutions</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="all" className="mt-0">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((project) => (
                  <Card className="overflow-hidden py-7" key={project.id}>
                  
                  <Image
                        src={project.image}
                        alt={project.title}
                        width={300}
                    height={300}
                        className="w-full object-contain h-32"
                  />
                 
                  <CardHeader>
                      <CardTitle>{project.title}</CardTitle>
                      <CardDescription>{project.category}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                        {project.description}
                    </p>
                  </CardContent>
                  <CardFooter className="justify-center">
                    <Button variant="outline" asChild >
                        <Link href={project.caseStudyUrl}>View Project</Link>
                    </Button>
                  </CardFooter>
                </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="web" className="mt-0">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {projects.filter(p => p.category === 'Web Development').map((project) => (
                  <Card className="overflow-hidden py-7" key={project.id}>
                  <Image
                      src={project.image}
                      alt={project.title}
                    width={300}
                    height={300}
                    className="w-full object-contain h-32"
                  />
                  <CardHeader>
                      <CardTitle>{project.title}</CardTitle>
                      <CardDescription>{project.category}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                        {project.description}
                    </p>
                  </CardContent>
                  <CardFooter className="justify-center">
                    <Button variant="outline" asChild>
                        <Link href={`/portfolio/${project.slug}`}>View Project</Link>
                    </Button>
                  </CardFooter>
                </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="mobile" className="mt-0">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {projects.filter(p => p.category === 'Mobile Development').map((project) => (
                  <Card className="overflow-hidden py-7" key={project.id}>
                  <Image
                      src={project.image}
                      alt={project.title}
                    width={300}
                    height={300}
                    className="w-full object-contain h-48"
                  />
                  <CardHeader>
                      <CardTitle>{project.title}</CardTitle>
                      <CardDescription>{project.category}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                        {project.description}
                    </p>
                  </CardContent>
                  <CardFooter className="justify-center">
                    <Button variant="outline" asChild>
                        <Link href={`/portfolio/${project.slug}`}>View Project</Link>
                    </Button>
                  </CardFooter>
                </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="enterprise" className="mt-0">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {projects.filter(p => p.category === 'Enterprise Software').map((project) => (
                  <Card className="overflow-hidden py-7" key={project.id}>
                  <Image
                      src={project.image}
                      alt={project.title}
                    width={300}
                    height={300}
                    className="w-full object-contain h-48"
                  />
                  <CardHeader>
                      <CardTitle>{project.title}</CardTitle>
                      <CardDescription>{project.category}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                        {project.description}
                    </p>
                  </CardContent>
                  <CardFooter className="justify-center">
                    <Button variant="outline" asChild>
                        <Link href={`/portfolio/${project.slug}`}>View Project</Link>
                    </Button>
                  </CardFooter>
                </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Project Preview */}
      {/* <section className="w-full py-6 md:py-8 lg:py-12 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Featured Project</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                A closer look at one of our most successful projects
              </p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="mx-auto lg:mr-auto">
              <Image
                src="https://img.freepik.com/premium-vector/illustration-woman-shopping-online-while-sitting-shopping-cart_861655-3126.jpg?ga=GA1.1.1307797374.1717403030&semt=ais_items_boosted&w=740"
                alt="E-Commerce Platform"
                width={550}
                height={550}
                className="rounded-lg object-contain"
              />
            </div>
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">E-Commerce Platform for Global Retailer</h3>
                <p className="text-muted-foreground">
                  We developed a comprehensive e-commerce solution for a global retail brand, helping them expand their
                  online presence and increase sales by 200% within the first year.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold">The Challenge</h4>
                <p className="text-sm text-muted-foreground">
                  The client needed a scalable, user-friendly e-commerce platform that could handle high traffic
                  volumes, integrate with their existing systems, and provide a seamless shopping experience across
                  devices.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold">Our Solution</h4>
                <p className="text-sm text-muted-foreground">
                  We designed and developed a custom e-commerce platform with advanced features including personalized
                  product recommendations, real-time inventory management, secure payment processing, and comprehensive
                  analytics.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold">Results</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>200% increase in online sales within the first year</li>
                  <li>35% improvement in conversion rate</li>
                  <li>50% reduction in cart abandonment</li>
                  <li>Seamless integration with existing inventory and CRM systems</li>
                </ul>
              </div>
              <div>
                <Button asChild>
                  <Link href="/portfolio/e-commerce">Read Full Project</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section> */}

    
    </div>
  )
}
