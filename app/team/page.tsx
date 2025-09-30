"use client";

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Github, Instagram, Linkedin, Twitter } from "lucide-react"
import { useEffect, useState } from "react"
import LoadingSpinner from "@/components/LoadingSpinner";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  shortBio?: string;
  department: 'CEO & Founder'|'Leadership' | 'Development' | 'Design' | 'Marketing' | 'Operations';
  socialLinks?: {
    linkedin?: string;
    twitter?: string;
    github?: string;
    instagram?: string;
  };
  featured: boolean;
}

export default function TeamPage() {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/teams")
      .then(res => res.json())
      .then(data => {
        setTeam(data);
        setLoading(false);
      });
  }, []);

  const filterByDepartment = (department: TeamMember["department"]) =>
    team.filter(member => member.role === department);

  // Helper function to render social links
  const renderSocialLinks = (member: TeamMember, size: "sm" | "lg" = "lg") => {
    const iconSize = size === "lg" ? "h-5 w-5" : "h-4 w-4";
    return (
      <div className={`flex ${size === "lg" ? "space-x-4" : "justify-center space-x-3"}`}>
        {member.socialLinks?.linkedin && (
          <Link href={member.socialLinks.linkedin} className="text-muted-foreground hover:text-primary">
            <Linkedin className={iconSize} />
            <span className="sr-only">LinkedIn</span>
          </Link>
        )}
        {member.socialLinks?.twitter && (
          <Link href={member.socialLinks.twitter} className="text-muted-foreground hover:text-primary">
            <Twitter className={iconSize} />
            <span className="sr-only">Twitter</span>
          </Link>
        )}
        {member.socialLinks?.github && (
          <Link href={member.socialLinks.github} className="text-muted-foreground hover:text-primary">
            <Github className={iconSize} />
            <span className="sr-only">GitHub</span>
          </Link>
        )}
        {member.socialLinks?.instagram && (
          <Link href={member.socialLinks.instagram} className="text-muted-foreground hover:text-primary">
            <Instagram className={iconSize} />
            <span className="sr-only">Instagram</span>
          </Link>
        )}
      </div>
    );
  };

  if (loading)  return LoadingSpinner();

  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Section */}
      <section className="w-full py-6 md:py-8 lg:py-12 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Our Team</h1>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                Meet the talented individuals behind OSO SOFTNOVA SOLUTIONS
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founders */}
      <section className="w-full py-6 md:py-8 lg:py-12">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Company Founder</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                The visionaries guiding OSO SOFTNOVA SOLUTIONS
              </p>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 justify-items:center">
            {filterByDepartment('CEO & Founder').map((member) => (
              <Card key={member.id} className="bg-background overflow-hidden">
              <div className="relative aspect-square">
                <Image
                    src={member.image} 
                    alt={member.name} 
                  layout="fill"
                  objectFit="cover"
                />
              </div>
              <CardHeader className="p-6">
                  <CardTitle>{member.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
              </CardHeader>
              <CardContent className="p-6 pt-0">
                <p className="text-sm text-muted-foreground mb-4">
                    {member.bio}
                  </p>
                  {renderSocialLinks(member, "lg")}
              </CardContent>
            </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      {filterByDepartment('Leadership').length > 0 && (
      <section className="w-full py-6 md:py-8 lg:py-12">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Leadership Team</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                The visionaries guiding OSO SOFTNOVA SOLUTIONS
              </p>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            
            {filterByDepartment('Leadership').map((member) => (
              <Card key={member.id} className="bg-background overflow-hidden">
              <div className="relative aspect-square">
                <Image
                    src={member.image} 
                    alt={member.name} 
                  layout="fill"
                  objectFit="cover"
                />
              </div>
              <CardHeader className="p-6">
                  <CardTitle>{member.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
              </CardHeader>
              <CardContent className="p-6 pt-0">
                <p className="text-sm text-muted-foreground mb-4">
                    {member.bio}
                  </p>
                  {renderSocialLinks(member, "lg")}
              </CardContent>
            </Card>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* Development Team */}
      {filterByDepartment('Development').length > 0 && (
      <section className="w-full py-6 md:py-8 lg:py-12 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Development Team</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                The talented developers who bring our solutions to life
              </p>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filterByDepartment('Development').map((member) => (
              <Card key={member.id} className="bg-background">
              <CardHeader className="p-4 text-center">
                <div className="flex justify-center mb-4">
                  <Image
                      src={member.image}
                      alt={member.name}
                    width={100}
                    height={100}
                    className="rounded-full"
                  />
                </div>
                  <CardTitle className="text-lg">{member.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
              </CardHeader>
              <CardContent className="p-4 pt-0 text-center">
                <p className="text-xs text-muted-foreground mb-4">
                    {member.bio}
                  </p>
                  {renderSocialLinks(member, "sm")}
              </CardContent>
            </Card>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* Design Team */}
      {filterByDepartment('Design').length > 0 && (
      <section className="w-full py-6 md:py-8 lg:py-12">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Design Team</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                The creative minds behind our stunning visuals and user experiences
              </p>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filterByDepartment('Design').map((member) => (
              <Card key={member.id} className="bg-background">
              <CardHeader className="p-4 text-center">
                <div className="flex justify-center mb-4">
                  <Image
                      src={member.image}
                      alt={member.name}
                    width={100}
                    height={100}
                    className="rounded-full"
                  />
                </div>
                  <CardTitle className="text-lg">{member.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
              </CardHeader>
              <CardContent className="p-4 pt-0 text-center">
                <p className="text-xs text-muted-foreground mb-4">
                    {member.bio}
                  </p>
                  {renderSocialLinks(member, "sm")}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* Marketing Team */}
      {filterByDepartment('Marketing').length > 0 && (
        <section className="w-full py-6 md:py-8 lg:py-12 bg-muted">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Marketing Team</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                  The experts who showcase our work and connect us with clients
                </p>
              </div>
                </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filterByDepartment('Marketing').map((member) => (
                <Card key={member.id} className="bg-background">
              <CardHeader className="p-4 text-center">
                <div className="flex justify-center mb-4">
                  <Image
                        src={member.image}
                        alt={member.name}
                    width={100}
                    height={100}
                    className="rounded-full"
                  />
                </div>
                    <CardTitle className="text-lg">{member.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{member.role}</p>
              </CardHeader>
              <CardContent className="p-4 pt-0 text-center">
                <p className="text-xs text-muted-foreground mb-4">
                      {member.bio}
                    </p>
                    {renderSocialLinks(member, "sm")}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Operations Team */}
      {filterByDepartment('Operations').length > 0 && (
        <section className="w-full py-6 md:py-8 lg:py-12">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Operations Team</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                  The professionals who keep our company running smoothly
                </p>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filterByDepartment('Operations').map((member) => (
                <Card key={member.id} className="bg-background">
                  <CardHeader className="p-4 text-center">
                    <div className="flex justify-center mb-4">
                      <Image
                        src={member.image}
                        alt={member.name}
                        width={100}
                        height={100}
                        className="rounded-full"
                      />
                </div>
                    <CardTitle className="text-lg">{member.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{member.role}</p>
                  </CardHeader>
                  <CardContent className="p-4 pt-0 text-center">
                    <p className="text-xs text-muted-foreground mb-4">
                      {member.bio}
                    </p>
                    {renderSocialLinks(member, "sm")}
              </CardContent>
            </Card>
              ))}
          </div>
        </div>
      </section>
      )}

      {/* Join Our Team CTA */}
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
