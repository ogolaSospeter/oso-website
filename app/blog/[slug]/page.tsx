import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Calendar, ChevronRight, ChevronLeft, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  // This would typically come from a database or CMS
  const blogPost = {
    title: "The Future of Software Development: Trends to Watch in 2025",
    excerpt:
      "Explore the emerging technologies and methodologies that are shaping the future of software development and how businesses can prepare for the changes ahead.",
    date: "May 2, 2025",
    readTime: "10 min read",
    author: {
      name: "John Smith",
      title: "CTO & Co-founder",
      image: "/placeholder.svg?height=100&width=100",
    },
    category: "Technology",
    tags: ["Software Development", "Future Tech", "AI", "Cloud Computing", "DevOps"],
    image: "/placeholder.svg?height=600&width=1200",
    content: [
      {
        type: "paragraph",
        content:
          "The software development landscape is constantly evolving, with new technologies, methodologies, and tools emerging at a rapid pace. As we look ahead to 2025, several trends are poised to significantly impact how we build, deploy, and maintain software. In this article, we'll explore these trends and discuss how businesses can prepare for the changes ahead.",
      },
      {
        type: "heading",
        content: "The Rise of AI-Assisted Development",
      },
      {
        type: "paragraph",
        content:
          "Artificial intelligence is revolutionizing software development processes. From code generation to testing and debugging, AI-powered tools are enhancing developer productivity and code quality. By 2025, we expect to see AI assistants becoming standard in development environments, capable of understanding context, suggesting optimizations, and automating routine tasks.",
      },
      {
        type: "paragraph",
        content:
          "These tools will not replace human developers but rather augment their capabilities, allowing them to focus on more creative and complex aspects of software development. Companies that embrace AI-assisted development early will gain a competitive advantage through increased efficiency and reduced time-to-market.",
      },
      {
        type: "image",
        src: "/placeholder.svg?height=400&width=800",
        alt: "AI-Assisted Development",
        caption: "AI tools are becoming increasingly sophisticated in assisting developers with coding tasks.",
      },
      {
        type: "heading",
        content: "Low-Code/No-Code Platforms Go Enterprise",
      },
      {
        type: "paragraph",
        content:
          "Low-code and no-code platforms have gained significant traction in recent years, enabling non-technical users to build applications without extensive programming knowledge. By 2025, these platforms will mature to handle enterprise-grade applications, with improved security, scalability, and integration capabilities.",
      },
      {
        type: "paragraph",
        content:
          "This democratization of software development will lead to increased collaboration between business users and IT departments, accelerating digital transformation initiatives. However, it will also raise new challenges in governance, quality assurance, and architecture management that organizations must address.",
      },
      {
        type: "heading",
        content: "The Evolution of Cloud-Native Development",
      },
      {
        type: "paragraph",
        content:
          "Cloud-native development approaches will continue to evolve, with serverless architectures and containerization becoming the norm rather than the exception. By 2025, we'll see more sophisticated platform engineering tools that abstract away infrastructure complexities, allowing developers to focus solely on application logic.",
      },
      {
        type: "paragraph",
        content:
          "Multi-cloud and hybrid cloud strategies will become more seamless, with improved interoperability standards and management tools. This will give organizations greater flexibility in deploying applications while optimizing for cost, performance, and compliance requirements.",
      },
      {
        type: "image",
        src: "/placeholder.svg?height=400&width=800",
        alt: "Cloud-Native Development",
        caption: "Cloud-native architectures are becoming increasingly sophisticated and abstracted.",
      },
      {
        type: "heading",
        content: "DevSecOps and Shift-Left Security",
      },
      {
        type: "paragraph",
        content:
          "Security will continue to shift left in the development process, with more robust tools for detecting vulnerabilities early in the development lifecycle. By 2025, we expect to see AI-powered security tools that can predict potential security issues before they occur and suggest remediations.",
      },
      {
        type: "paragraph",
        content:
          "The integration of security into DevOps practices (DevSecOps) will become more seamless, with automated security testing and compliance verification becoming standard components of CI/CD pipelines. This will help organizations maintain security without sacrificing development velocity.",
      },
      {
        type: "heading",
        content: "Quantum Computing Enters the Mainstream",
      },
      {
        type: "paragraph",
        content:
          "While still in its early stages, quantum computing will begin to impact mainstream software development by 2025. We'll see more accessible quantum computing frameworks and cloud services, enabling developers to experiment with quantum algorithms for specific use cases like optimization, cryptography, and simulation.",
      },
      {
        type: "paragraph",
        content:
          "Organizations should start exploring quantum computing's potential applications in their industry and consider how their software architecture might need to evolve to leverage quantum capabilities in the future.",
      },
      {
        type: "heading",
        content: "Conclusion: Preparing for the Future",
      },
      {
        type: "paragraph",
        content:
          "The future of software development promises exciting opportunities and challenges. To stay competitive in 2025 and beyond, organizations should invest in upskilling their development teams, modernizing their development processes, and establishing flexible architectures that can adapt to emerging technologies.",
      },
      {
        type: "paragraph",
        content:
          "At OSO SOFTNOVA SOLUTIONS, we're committed to helping our clients navigate these changes and leverage new technologies to drive innovation and growth. Contact us to learn how we can help your organization prepare for the future of software development.",
      },
    ],
    relatedPosts: [
      {
        title: "How AI is Transforming Software Development",
        excerpt:
          "Artificial intelligence is revolutionizing the way we build software. Learn how AI-powered tools are enhancing developer productivity and code quality.",
        date: "May 1, 2025",
        image: "/placeholder.svg?height=300&width=400",
        slug: "ai-transforming-software-development",
      },
      {
        title: "The Rise of Microservices Architecture",
        excerpt:
          "Explore the benefits and challenges of microservices architecture and how it's changing the way we design and deploy applications.",
        date: "April 25, 2025",
        image: "/placeholder.svg?height=300&width=400",
        slug: "microservices-architecture",
      },
      {
        title: "Cloud-Native Development: Benefits and Challenges",
        excerpt:
          "Discover the advantages and potential pitfalls of cloud-native development and how it's reshaping the software industry.",
        date: "April 10, 2025",
        image: "/placeholder.svg?height=300&width=400",
        slug: "cloud-native-development",
      },
    ],
    slug: params.slug,
  }

  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Section */}
      <section className="w-full py-6 md:py-8 lg:py-12 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <Link
                href="/blog"
                className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary"
              >
                <ArrowLeft className="mr-1 h-4 w-4" />
                Back to Blog
              </Link>
              <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary mb-2">
                {blogPost.category}
              </div>
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">{blogPost.title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
                <div className="flex items-center">
                  <Calendar className="mr-1 h-4 w-4" />
                  <span>{blogPost.date}</span>
                </div>
                <div className="flex items-center">
                  <span>{blogPost.readTime}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 pt-4">
              <Image
                src={blogPost.author.image || "/placeholder.svg"}
                alt={blogPost.author.name}
                width={50}
                height={50}
                className="rounded-full"
              />
              <div>
                <p className="font-medium">{blogPost.author.name}</p>
                <p className="text-sm text-muted-foreground">{blogPost.author.title}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Post Content */}
      <section className="w-full py-6 md:py-8 lg:py-12">
        <div className="container px-4 md:px-6">
          <div className="grid gap-10 lg:grid-cols-3 lg:gap-12">
            <div className="lg:col-span-2 space-y-10">
              <Image
                src={blogPost.image || "/placeholder.svg"}
                alt={blogPost.title}
                width={1200}
                height={600}
                className="rounded-lg object-cover w-full"
              />

              <div className="prose prose-lg max-w-none dark:prose-invert">
                {blogPost.content.map((section, index) => {
                  if (section.type === "paragraph") {
                    return (
                      <p key={index} className="text-muted-foreground mb-6">
                        {section.content}
                      </p>
                    )
                  } else if (section.type === "heading") {
                    return (
                      <h2 key={index} className="text-2xl font-bold mt-8 mb-4">
                        {section.content}
                      </h2>
                    )
                  } else if (section.type === "image") {
                    return (
                      <figure key={index} className="my-8">
                        <Image
                          src={section.src || "/optimized/app.png"}
                          alt={section.alt || "Image description not available"}
                          width={800}
                          height={400}
                          className="rounded-lg object-cover w-full"
                        />
                        <figcaption className="text-center text-sm text-muted-foreground mt-2">
                          {section.caption}
                        </figcaption>
                      </figure>
                    )
                  }
                  return null
                })}
              </div>

              <div className="flex flex-wrap gap-2 pt-4">
                {blogPost.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/blog/tag/${tag.toLowerCase().replace(/\s+/g, "-")}`}
                    className="inline-flex items-center rounded-md bg-primary/10 px-3 py-1 text-sm font-medium text-primary hover:bg-primary/20"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>

              <div className="flex justify-between items-center pt-6 border-t">
                <Button variant="ghost" className="flex items-center gap-1">
                  <ChevronLeft className="h-4 w-4" />
                  Previous Post
                </Button>
                <Button variant="ghost" className="flex items-center gap-1">
                  Next Post
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-muted rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4">Share This Post</h3>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" className="rounded-full">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4"
                    >
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                    <span className="sr-only">Facebook</span>
                  </Button>
                  <Button variant="outline" size="icon" className="rounded-full">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4"
                    >
                      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                    </svg>
                    <span className="sr-only">Twitter</span>
                  </Button>
                  <Button variant="outline" size="icon" className="rounded-full">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect width="4" height="12" x="2" y="9" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                    <span className="sr-only">LinkedIn</span>
                  </Button>
                  <Button variant="outline" size="icon" className="rounded-full">
                    <Share2 className="h-4 w-4" />
                    <span className="sr-only">Share</span>
                  </Button>
                </div>
              </div>

              <div className="bg-muted rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4">About the Author</h3>
                <div className="flex items-center gap-4 mb-4">
                  <Image
                    src={blogPost.author.image || "/placeholder.svg"}
                    alt={blogPost.author.name}
                    width={80}
                    height={80}
                    className="rounded-full"
                  />
                  <div>
                    <p className="font-medium">{blogPost.author.name}</p>
                    <p className="text-sm text-muted-foreground">{blogPost.author.title}</p>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm">
                  John is a technology enthusiast with over 15 years of experience in software development. He
                  specializes in emerging technologies and their application in business contexts.
                </p>
              </div>

              <div className="bg-muted rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4">Related Posts</h3>
                <div className="space-y-4">
                  {blogPost.relatedPosts.map((post, index) => (
                    <div key={index}>
                      <Link href={`/blog/${post.slug}`} className="group">
                        <div className="flex gap-4">
                          <Image
                            src={post.image || "/placeholder.svg"}
                            alt={post.title}
                            width={80}
                            height={60}
                            className="rounded-md object-cover"
                          />
                          <div>
                            <h4 className="font-medium group-hover:text-primary">{post.title}</h4>
                            <p className="text-xs text-muted-foreground">{post.date}</p>
                          </div>
                        </div>
                      </Link>
                      {index < blogPost.relatedPosts.length - 1 && <Separator className="my-4" />}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-muted rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4">Subscribe to Our Newsletter</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Stay updated with our latest articles, insights, and company news.
                </p>
                <form className="space-y-2">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    required
                  />
                  <Button className="w-full">Subscribe</Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* More Articles Section */}
      <section className="w-full py-6 md:py-8 lg:py-12 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">More Articles</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                Explore more insights from our blog
              </p>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {blogPost.relatedPosts.map((post, index) => (
              <Card key={index} className="overflow-hidden">
                <Image
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  width={400}
                  height={300}
                  className="w-full object-cover h-48"
                />
                <CardHeader>
                  <CardTitle>{post.title}</CardTitle>
                  <CardDescription>{post.date}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{post.excerpt}</p>
                </CardContent>
                <div className="p-6 pt-0">
                  <Button variant="outline" asChild>
                    <Link href={`/blog/${post.slug}`}>Read More</Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-6 md:py-8 lg:py-12">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Ready to Transform Your Business?
              </h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
                Let's discuss how OSO SOFTNOVA SOLUTIONS can help you achieve your digital goals.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button size="lg" asChild>
                <Link href="/contact">Schedule a Consultation</Link>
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
