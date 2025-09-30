"use client";
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { getEmployeeTestimonials } from '@/lib/repositories/employeeTestimonials'
import { useEffect, useState } from "react";
import LoadingSpinner from "@/components/LoadingSpinner";


interface Testimonial {
  id: string;
  name: string;
  role: string;
  image: string;
  content: string;
};


export default function CareersPage() {

  const [employeeTestimonials, setEmployeeTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/testimonials")
      .then(res => res.json())
      .then(data => {
        if (data.employeeTestimonials) {
          setEmployeeTestimonials(data.employeeTestimonials);
        } else {
          console.error("No employee testimonials found");
        }
        setLoading(false)
      })
  }, [])
  
 

  if(loading) return LoadingSpinner();

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-6">Careers</h1>
      {/* Hero Section */}
      <section className="w-full py-6 md:py-24 lg:py-12 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Careers at OSO SOFTNOVA SOLUTIONS</h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  Join a passionate, innovative, and diverse team that is shaping the future of technology. We believe in empowering our people, fostering growth, and making a real impact.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row mt-4">
                <Button size="lg" asChild>
                  <Link href="/job-openings">View Open Positions</Link>
                </Button>
              </div>
            </div>
            <div className="mx-auto lg:ml-auto">
              <Image
                src="/optimized/careers.jpg"
                alt="Join Our Team"
                width={800}
                height={800}
                className="rounded-lg object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="w-full py-6 md:py-24 lg:py-12">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Why Join Us?</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                We offer a collaborative environment, opportunities for growth, and the chance to work on exciting projects that make a difference. Here's what you can expect:
              </p>
            </div>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="flex flex-col items-center text-center space-y-2 p-6 border rounded-lg bg-background">
            <div className="p-3 border rounded-lg">
              <Image
                src="https://cdn-icons-png.freepik.com/256/11334/11334267.png?ga=GA1.1.1926070474.1749291030&semt=ais_incoming"
                alt="Network Icon"
                width={40}
                height={40}
                className="object-contain"
              />
            </div>
              <h4 className="text-xl font-medium">Career Growth</h4>
              <p className="text-sm text-muted-foreground">
                We invest in your professional development with mentorship, training, and clear growth paths.
              </p>
            </div>
            <div className="flex flex-col items-center text-center space-y-2 p-6 border rounded-lg bg-background">
            <div className="p-3 border rounded-lg">
              <Image
                src="https://cdn-icons-png.freepik.com/256/2082/2082815.png?ga=GA1.1.1926070474.1749291030&semt=ais_incoming"
                alt="Network Icon"
                width={40}
                height={40}
                className="object-contain"
              />
            </div>
                        <h4 className="text-xl font-medium">Remote Flexibility</h4>
                  <p className="text-sm text-muted-foreground">
                Work from anywhere, with flexible hours and a healthy work-life balance.
              </p>
            </div>
            <div className="flex flex-col items-center text-center space-y-2 p-6 border rounded-lg bg-background">
            <div className="p-3 border rounded-lg">
              <Image
                src="https://cdn-icons-png.freepik.com/256/3052/3052414.png?ga=GA1.1.1926070474.1749291030&semt=ais_incoming"
                alt="Network Icon"
                width={40}
                height={40}
                className="object-contain"
              />
            </div>
              <h4 className="text-xl font-medium">Innovative Projects</h4>
                  <p className="text-sm text-muted-foreground">
                Collaborate on cutting-edge solutions for clients across industries.
              </p>
            </div>
            <div className="flex flex-col items-center text-center space-y-2 p-6 border rounded-lg bg-background">
            <div className="p-3 border rounded-lg">
              <Image
                src="https://cdn-icons-png.freepik.com/256/16115/16115056.png?ga=GA1.1.1926070474.1749291030&semt=ais_incoming"
                alt="Network Icon"
                width={40}
                height={40}
                className="object-contain"
              />
            </div>
              <h4 className="text-xl font-medium">Inclusive Culture</h4>
                  <p className="text-sm text-muted-foreground">
                We celebrate diversity and foster a supportive, inclusive workplace.
              </p>
            </div>
            <div className="flex flex-col items-center text-center space-y-2 p-6 border rounded-lg bg-background">
            <div className="p-3 border rounded-lg">
              <Image
                src="https://cdn-icons-png.freepik.com/256/3087/3087401.png?ga=GA1.1.1926070474.1749291030&semt=ais_incoming"
                alt="Network Icon"
                width={40}
                height={40}
                className="object-contain"
              />
            </div>
              <h4 className="text-xl font-medium">Recognition & Rewards</h4>
                  <p className="text-sm text-muted-foreground">
                Your contributions are valued and recognized with competitive compensation and benefits.
              </p>
            </div>
            <div className="flex flex-col items-center text-center space-y-2 p-6 border rounded-lg bg-background">
            <div className="p-3 border rounded-lg">
              <Image
                src="https://cdn-icons-png.freepik.com/256/15334/15334390.png?ga=GA1.1.1926070474.1749291030&semt=ais_incoming"
                alt="Network Icon"
                width={40}
                height={40}
                className="object-contain"
              />
            </div>
              <h4 className="text-xl font-medium">Team Spirit</h4>
                  <p className="text-sm text-muted-foreground">
                Enjoy team events, hackathons, and a fun, collaborative atmosphere.
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* Application Process */}
      <section className="w-full py-6 md:py-24 lg:py-12">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Our Application Process</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                What to expect when you apply for a position at OSO SOFTNOVA SOLUTIONS
              </p>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-4">
            <div className="flex flex-col items-center text-center space-y-2 p-6 border rounded-lg">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground text-xl font-bold mb-2">
                1
              </div>
              <h3 className="text-xl font-bold">Application Review</h3>
              <p className="text-sm text-muted-foreground">
                Our hiring team reviews your application and resume to assess your qualifications and experience.
              </p>
            </div>
            <div className="flex flex-col items-center text-center space-y-2 p-6 border rounded-lg">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground text-xl font-bold mb-2">
                2
              </div>
              <h3 className="text-xl font-bold">Initial Interview</h3>
              <p className="text-sm text-muted-foreground">
                A phone or video call to discuss your background, skills, and interest in the position.
              </p>
            </div>
            <div className="flex flex-col items-center text-center space-y-2 p-6 border rounded-lg">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground text-xl font-bold mb-2">
                3
              </div>
              <h3 className="text-xl font-bold">Technical Assessment</h3>
              <p className="text-sm text-muted-foreground">
                Depending on the role, you may be asked to complete a skills assessment or technical challenge.
              </p>
            </div>
            <div className="flex flex-col items-center text-center space-y-2 p-6 border rounded-lg">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground text-xl font-bold mb-2">
                4
              </div>
              <h3 className="text-xl font-bold">Final Interview</h3>
              <p className="text-sm text-muted-foreground">
                Meet with team members and leadership to discuss the role in depth and determine mutual fit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Life at OSO SOFTNOVA Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Life at OSO SOFTNOVA</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                Hear from our team members about their experiences working with us
              </p>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2 mt-8 justify-items-center w-full max-w-6xl mx-auto">
          {employeeTestimonials.map((testimonial) => (
              <Card key={testimonial.id} className="bg-background">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                    width={60}
                    height={60}
                    className="rounded-full"
                  />
                  <div>
                      <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                      <CardDescription>{testimonial.role}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                    {testimonial.content}
                </p>
              </CardContent>
            </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-6 md:py-24 lg:py-12">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Join Our Team.</h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
                Browse our open positions and take the next step in your career with OSO SOFTNOVA SOLUTIONS.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button size="lg">
                <Link href="#" className="text-primary-foreground">
                  View All Positions
                </Link>
              </Button>
              <Button variant="outline" size="lg" disabled>
                <Link href="/contact">Contact Recruiting Team</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
