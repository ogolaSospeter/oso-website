import Image from "next/image"
import { ArrowRight, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { getClientTestimonials } from '@/lib/repositories/clientTestimonials'
import ProjectsSection from "@/components/projects-section"
import { getAllServices } from '@/lib/repositories/services'
import MaintenanceBanner from "@/components/maintenance-banner"
import LoadingLink from "@/components/LoadingLink"
import OpportunitiesBanner from "@/components/opportunitiesBanner"

export default async function HomePage() {
  const clientTestimonials = await getClientTestimonials();
  const services = await getAllServices();
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

const res = await fetch(`${baseUrl}/api/jobs`, {
  cache: "no-store",
});


  let jobs: any[] = [];
  if (res.ok) {
    const data = await res.json();
    jobs = data.filter((job: any) => {
      const closingDate = new Date(job.dateClosing);
      return job.status === "active" && closingDate >= new Date();
    });
  }
  return (
    <div className="flex flex-col gap-0 pb-8">
      <MaintenanceBanner />
      {jobs.length > 0 && <OpportunitiesBanner />}
      {/* Hero Section */}
      <section className="w-full py-8 md:py-12 lg:py-16 bg-gradient-to-b from-background to-muted">
        <div className="container px-4 md:px-6">
          <div className="grid gap-4 lg:grid-cols-2 lg:gap-8 items-center">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h3 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">Transforming Ideas Into Powerful Digital Solutions</h3>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  At OSO SOFTNOVA SOLUTIONS, Customer Satisfaction and Upholding the best of Standards is our Priority.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button asChild size="lg" className="bg-secondary hover:bg-secondary/90">
                  <LoadingLink href="/contact">Holla Us🤗</LoadingLink>
                </Button>
                <Button variant="outline" size="lg" asChild className="border-accent text-accent hover:bg-accent/10">
                  <LoadingLink href="/services">Explore Services</LoadingLink>
                </Button>
              </div>
            </div>
            <div className="mx-auto lg:ml-auto">
              <Image
                src="/optimized/logo.png"
                alt="Hero Image"
                width={250}
                height={250}
                className="rounded-lg object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="w-full py-8 md:py-12 lg:py-16">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-2 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Our Services</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Comprehensive software solutions tailored to your business needs
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-8xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 mt-8">
            {services.map((service) => {
              return (
                <Card key={service.id}>
                  <CardHeader className="pb-2 justify-center flex flex-col items-center">
                    <Image src={service.icon!} width={40} height={40} alt={service.slug} />
              </CardHeader>
                    
                  <CardContent className="flex flex-col gap-4">
                    <CardTitle>{service.title}</CardTitle>
                <CardDescription>
                      {service.overview}
                </CardDescription>
               
                   
                  </CardContent>
                  <CardFooter className="justify-center">
                <Button variant="ghost" size="sm" asChild className="gap-1">
                      <LoadingLink href={`/services/${service.slug}`} >
                    Learn more <ArrowRight className="h-4 w-4" />
                      </LoadingLink>
                </Button>
              </CardFooter>
            </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="w-full py-8 md:py-12 lg:py-16 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="grid gap-4 lg:grid-cols-2 lg:gap-8 items-center">
            <div className="mx-auto lg:mr-auto">
              <Image
                src="https://img.freepik.com/premium-vector/vector-illustration-app-rating-concept-with-people-characters-giving-feedback-customer-reviews_675567-3636.jpg?uid=R143684825&ga=GA1.1.1307797374.1717403030&semt=ais_items_boosted&w=740"
                alt="Why Choose Us"
                width={650}
                height={650}
                className="rounded-lg object-contain"
              />
            </div>
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Why Choose OSO SOFTNOVA</h2>
                <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
                  We combine technical expertise with business acumen to deliver solutions that drive growth and
                  innovation.
                </p>
              </div>
              <ul className="grid gap-4">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-secondary mt-0.5" />
                  <div>
                    <h3 className="font-medium">Expert Team</h3>
                    <p className="text-sm text-muted-foreground">
                      Skilled developers, designers, and project managers with years of industry experience
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-secondary mt-0.5" />
                  <div>
                    <h3 className="font-medium">Cutting-edge Technology</h3>
                    <p className="text-sm text-muted-foreground">
                      We stay ahead of the curve with the latest technologies and development practices
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-secondary mt-0.5" />
                  <div>
                    <h3 className="font-medium">Client-focused Approach</h3>
                    <p className="text-sm text-muted-foreground">
                      We prioritize your business goals and work collaboratively to achieve them
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-secondary mt-0.5" />
                  <div>
                    <h3 className="font-medium">Scalable Solutions</h3>
                    <p className="text-sm text-muted-foreground">
                      Our solutions grow with your business, adapting to changing needs and requirements
                    </p>
                  </div>
                </li>
              </ul>
              <div>
                <Button asChild>

                  <LoadingLink href="/about" >Learn More About Us</LoadingLink>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="w-full py-8 md:py-12 lg:py-16 bg-background">
        <div className="container px-4 md:px-6">
          <ProjectsSection />
        </div>
      </section>

      {/* Testimonials */}
      <section className="w-full py-4 md:py-8 lg:py-16 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">What Our Clients Say</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                Hear from our satisfied clients about their experience working with us
              </p>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mt-8 max-w-7xl mx-auto">
            {clientTestimonials.map((testimonial) => (
              <Card key={testimonial.id} className="bg-background">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <Image
                      src={testimonial.imageSrc}
                      alt={testimonial.author}
                      width={100}
                      height={100}
                      className="rounded"
                    />
                    <div>
                      <CardTitle className="text-lg">{testimonial.author}</CardTitle>
                      <CardDescription>{testimonial.position}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.quote}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-8 md:py-12 lg:py-16 border-t">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-3 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Your Business Transformation Begins with us!
              </h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
                Let's discuss how OSO SOFTNOVA SOLUTIONS can help you achieve your digital goals.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button size="lg" asChild className="bg-secondary hover:bg-secondary/90">
                <LoadingLink href="/contact">Schedule a Consultation</LoadingLink>
              </Button>
              <Button variant="outline" size="lg" asChild className="border-accent text-accent hover:bg-accent/10">
                <LoadingLink href="/services" >Explore Our Services</LoadingLink>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      {/* <section className="w-full py-8 md:py-12 lg:py-16 bg-muted">
        <div className="container px-4 md:px-6">
          <NewsletterSignup />
        </div>
      </section> */}

    </div>
  )
}
