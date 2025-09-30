"use client"
import Link from "next/link"
import Image from "next/image"
import { Code, Database, Globe, Layers, Smartphone, CheckCircle, Brain } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import LoadingSpinner from "@/components/LoadingSpinner"

// Function to get the appropriate icon component based on the icon name string
const getIconComponent = (iconName: string) => {
  switch (iconName) {
    case "Globe":
      return <Globe className="h-12 w-12 text-primary mb-2" />;
    case "Smartphone":
      return <Smartphone className="h-12 w-12 text-primary mb-2" />;
    case "Code":
      return <Code className="h-12 w-12 text-primary mb-2" />;
    case "Database":
      return <Database className="h-12 w-12 text-primary mb-2" />;
    case "Layers":
      return <Layers className="h-12 w-12 text-primary mb-2" />;
    case "Brain":
      return <Brain className="h-12 w-12 text-primary mb-2" />;
    default:
      return <CheckCircle className="h-12 w-12 text-primary mb-2" />;
  }
};

export default function ServicesPage() {
  const [services, setServices] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/services")
      .then(res => res.json())
      .then(data => {
        setServices(data)
        setLoading(false)
      })
  }, [])

  if (loading) return <LoadingSpinner />;  

  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Section */}
      <section className="w-full py-6 md:py-8 lg:py-12 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Our Services</h1>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                Comprehensive software development solutions tailored to your business needs
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="w-full py-6 md:py-8 lg:py-12">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                  Tailored Solutions for Modern Businesses
                </h2>
                <p className="text-muted-foreground md:text-lg">
                  At OSO SOFTNOVA SOLUTIONS, we offer a comprehensive range of software development services designed to
                  help businesses thrive in the digital era. Our team of experienced developers, designers, and project
                  managers work collaboratively to deliver solutions that address your unique challenges and drive
                  tangible results.
                </p>
                <p className="text-muted-foreground md:text-lg">
                  Whether you need a custom web application, mobile app, or enterprise software solution, we have the
                  expertise and resources to bring your vision to life.
                </p>
              </div>
              <div>
                <Button asChild>
                  <Link href="/contact">Schedule a Consultation</Link>
                </Button>
              </div>
            </div>
            <div className="mx-auto lg:ml-auto">
              <Image
              src = "https://img.freepik.com/premium-vector/system-maintenance-website-page_1124-1035.jpg?uid=R143684825&ga=GA1.1.1307797374.1717403030&semt=ais_items_boosted&w=740"
                alt="Services Overview"
                width={500}
                height={500}
                className="rounded-lg object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="w-full py-6 md:py-8 lg:py-12">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Our Service Offerings</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                Explore our range of services designed to meet your technology needs
              </p>
            </div>
          </div>

          {/* Map through services */}
          {services.map((service, index) => (
            <div key={service.id} className={`mb-16 last:mb-0`}>
              <div className="grid gap-6 lg:grid-cols-2 lg:gap-6 items-center">
                {/* For even items (0, 2, 4...) - image appears on the left side in desktop */}
                {index % 2 === 0 ? (
                  <>
                    <div className="lg:order-1 order-2">
                      <div className="flex justify-center">
              <Image
                          src={service.image}
                          alt={service.title}
                width={400}
                height={400}
                          className="rounded-lg object-cover max-w-full"
              />
            </div>
          </div>
                    <div className="lg:order-2 order-1 flex flex-col justify-center space-y-4">
                      {getIconComponent(service.icon)}
                      <h3 className="text-2xl font-bold">{service.title}</h3>
              <p className="text-muted-foreground">
                        {service.overview}
              </p>
              <ul className="space-y-2">
              {(Array.isArray(service.featuredBenefits)
              ? service.featuredBenefits
              : Array.isArray(service.benefits)
                ? service.benefits.slice(0, 5)
                : []
            ).map((benefit: string, i: number) => (
                            <li key={i} className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-secondary mt-0.5" />
                            <span>{benefit}</span>
                </li>
                        ))}
              </ul>
              <div>
                <Button variant="outline" asChild>
                          <Link href={`/services/${service.slug}`}>Learn More</Link>
                </Button>
              </div>
            </div>
                  </>
                ) : (
                  <>
                    {/* For odd items (1, 3, 5...) - image appears on the right side in desktop */}
                    <div className="lg:order-1 order-1 flex flex-col justify-center space-y-4">
                      {getIconComponent(service.icon)}
                      <h3 className="text-2xl font-bold">{service.title}</h3>
              <p className="text-muted-foreground">
                        {service.description}
              </p>
              <ul className="space-y-2">
              {(Array.isArray(service.featuredBenefits)
  ? service.featuredBenefits
  : Array.isArray(service.benefits)
    ? service.benefits.slice(0, 5)
    : []
).map((benefit: string, i: number) => (                          <li key={i} className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-secondary mt-0.5" />
                            <span>{benefit}</span>
                </li>
                        ))}
              </ul>
              <div>
                <Button variant="outline" asChild>
                          <Link href={`/services/${service.slug}`}>Learn More</Link>
                </Button>
              </div>
            </div>
                    <div className="lg:order-2 order-2">
                      <div className="flex justify-center">
              <Image
                          src={service.image}
                          alt={service.title}
                width={400}
                height={400}
                          className="rounded-lg object-cover max-w-full"
              />
            </div>
          </div>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-6 md:py-8 lg:py-12">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
                Contact us today to discuss your project requirements and how our services can help your business grow.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button size="lg" asChild>
                <Link href="/contact">Schedule a Consultation</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
