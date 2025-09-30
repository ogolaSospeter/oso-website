"use client"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CheckCircle, Users, Award, TrendingUp } from "lucide-react"
import { useEffect, useState } from "react"
import LoadingSpinner from "@/components/LoadingSpinner"
import { Card, CardContent } from "@/components/ui/card"


export default function AboutPage() {
  const [featuredTeamMembers, setFeaturedTeamMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/teams?featured=true")
      .then(res => res.json())
      .then(data => {
        setFeaturedTeamMembers(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <LoadingSpinner />;
  
  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Section */}
      <section className="w-full py-6 md:py-8 lg:py-12 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">About OSO SOFTNOVA SOLUTIONS</h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  We're a team of passionate technologists dedicated to creating innovative software solutions that
                  drive business growth.
                </p>
              </div>
            </div>
            <div className="mx-auto lg:ml-auto">
              <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-0">
                  <Image
                    // src="https://media.istockphoto.com/id/482689913/vector/about-us-talk-bubble.jpg?s=612x612&w=0&k=20&c=4cIMq__A8fAULjA2DYBG5RtcCg6TxzM3zCu3Ej4rsKA="
                    // src="https://media.istockphoto.com/id/1211513704/vector/about-us-blue-typography-banner.jpg?s=612x612&w=0&k=20&c=S-ewuVmyuvs59kbU6EaQO2BL1D4HGJ0T_h-PUhLDXnU="
                    src = "https://media.istockphoto.com/id/508188237/vector/about-us-on-blackboard-in-wooden-frame.jpg?s=612x612&w=0&k=20&c=lA4mzBh-QJiHtqJdBGFpjhEcNBZC2jvyv7RC0SD51pk="
                    alt="Our Team"
                    width={500}
                    height={500}
                    className="rounded-lg object-cover w-full h-[500px]"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = "/placeholder.jpg?height=500&width=500";
                    }}
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="w-full py-6 md:py-8 lg:py-12">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="mx-auto lg:mr-auto order-2 lg:order-1">
              <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-0">
                  <Image
                    // src="https://media.istockphoto.com/id/1333631636/vector/startup-lifecycle-phases-vector-infographic-template.jpg?s=612x612&w=0&k=20&c=qwJbJGKEuWtke2MllGniB1ddmx1KwZpGel_BbgzzYt4="
                    src="https://media.istockphoto.com/id/1326969484/vector/copywriting-writing-icon-creative-writing-and-storytelling-education-concept-writing.jpg?s=612x612&w=0&k=20&c=nYwnDT-cpf_nkgEJ2bue0x3FNVy___iBCLNNSkVJ6kw="
                    alt="Our Story"
                    width={500}
                    height={500}
                    className="rounded-lg object-contain w-full h-[500px]"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = "/placeholder.jpg?height=500&width=500";
                    }}
                  />
                </CardContent>
              </Card>
            </div>
            <div className="flex flex-col justify-center space-y-4 order-1 lg:order-2">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Our Story</h2>
                <p className="text-muted-foreground md:text-lg">
                  Founded in 2025, OSO SOFTNOVA SOLUTIONS began with a simple mission: to help businesses leverage
                  technology to achieve their goals. What started as a small team of developers has grown into a
                  full-service software development company serving clients across industries.
                </p>
                <p className="text-muted-foreground md:text-lg">
                  Our journey has been defined by a commitment to excellence, innovation, and client satisfaction. We've
                  built our reputation on delivering high-quality solutions that address real business challenges and
                  create tangible value.
                </p>
                <p className="text-muted-foreground md:text-lg">
                  Today, we continue to push the boundaries of what's possible, embracing new technologies and
                  methodologies to deliver cutting-edge solutions for our clients.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission & Values */}
      <section className="w-full py-6 md:py-8 lg:py-12 bg-muted relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 to-amber-500/10 pointer-events-none" />
        <div className="container px-4 md:px-6 relative">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Our Mission & Values</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                The principles that guide our work and define our culture
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:gap-12">
            <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-muted-foreground md:text-lg">
                  To empower businesses through innovative technology solutions that drive growth, efficiency, and
                  competitive advantage. We strive to be a trusted partner in our clients' digital transformation
                  journeys, delivering value through expertise, collaboration, and a deep understanding of their unique
                  challenges.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-muted-foreground md:text-lg">
                  To be the leading software development partner for forward-thinking organizations, recognized for our
                  technical excellence, innovative solutions, and exceptional client service. We envision a world where
                  technology enables businesses of all sizes to achieve their full potential.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12">
            <h3 className="text-2xl font-bold mb-6 text-center">Our Core Values</h3>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6 flex flex-col items-center text-center space-y-2">
                  <Award className="h-12 w-12 text-yellow-500 mb-2" />
                  <h4 className="text-xl font-medium">Excellence</h4>
                  <p className="text-sm text-muted-foreground">
                    We strive for excellence in everything we do, from code quality to client communication.
                  </p>
                </CardContent>
              </Card>
              <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6 flex flex-col items-center text-center space-y-2">
                  <TrendingUp className="h-12 w-12 text-yellow-500 mb-2" />
                  <h4 className="text-xl font-medium">Innovation</h4>
                  <p className="text-sm text-muted-foreground">
                    We embrace new technologies and approaches to solve complex problems creatively.
                  </p>
                </CardContent>
              </Card>
              <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6 flex flex-col items-center text-center space-y-2">
                  <Users className="h-12 w-12 text-yellow-500 mb-2" />
                  <h4 className="text-xl font-medium">Collaboration</h4>
                  <p className="text-sm text-muted-foreground">
                    We work closely with our clients, fostering partnerships built on trust and transparency.
                  </p>
                </CardContent>
              </Card>
              <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6 flex flex-col items-center text-center space-y-2">
                  <CheckCircle className="h-12 w-12 text-yellow-500 mb-2" />
                  <h4 className="text-xl font-medium">Integrity</h4>
                  <p className="text-sm text-muted-foreground">
                    We conduct business with honesty, ethics, and a commitment to doing what's right.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="w-full py-6 md:py-8 lg:py-12">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Meet Our Team</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                The talented individuals behind OSO SOFTNOVA SOLUTIONS
              </p>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {featuredTeamMembers.map((member) => (
              <Card key={member.id} className="shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <div className="relative w-48 h-48 mb-4">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="rounded-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = "/placeholder.jpg?height=200&width=200";
                      }}
                    />
                  </div>
                  <h3 className={`text-xl font-bold ${member.id === "ogola-sospeter" ? "text-primary" : ""}`}>{member.name}</h3>
                  <p className="text-muted-foreground">{member.role}</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    {member.shortBio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex justify-center mt-12">
            <Button asChild>
              <Link href="/team">View Full Team</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-6 md:py-8 lg:py-12 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Join Our Team</h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
                We're always looking for talented individuals to join our growing team. Check out our current openings.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button size="lg" asChild>
                <Link href="/careers">View Open Positions</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}