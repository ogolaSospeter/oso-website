"use client";
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useState, useTransition } from "react"
import { useNavigation } from "react-day-picker"
import LoadingSpinner from "@/components/LoadingSpinner"
import { withLoading } from '../components/withLoading'

function BlogPage() {
  const [loading, setLoading] = useState(true)
  const [navigating, setNavigating] = useTransition();

  (navigating || loading) ?
  LoadingSpinner() : setLoading(false)
  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Section */}
      <section className="w-full py-6 md:py-8 lg:py-12 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Our Blog</h1>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                Insights, news, and perspectives from the OSO SOFTNOVA team
              </p>
            </div>
            <div className="w-full max-w-sm space-y-2">
              <form className="flex space-x-2">
                <Input type="text" placeholder="Search articles..." className="max-w-lg flex-1" />
                <Button type="submit">Search</Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="w-full py-6 md:py-8 lg:py-12">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="mx-auto lg:mr-auto">
              <Image
                src="/placeholder.jpg?height=500&width=500"
                alt="Featured Article"
                width={500}
                height={500}
                className="rounded-lg object-cover"
              />
            </div>
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Featured</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                  The Future of Software Development: Trends to Watch in 2025
                </h2>
                <p className="text-muted-foreground md:text-lg">
                  Explore the emerging technologies and methodologies that are shaping the future of software
                  development and how businesses can prepare for the changes ahead.
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <Image
                  src="/placeholder.jpg?height=100&width=100"
                  alt="Author"
                  width={40}
                  height={40}
                  className="rounded-full"
                />
                <div>
                  <p className="text-sm font-medium">John Smith</p>
                  <p className="text-xs text-muted-foreground">May 2, 2025 • 10 min read</p>
                </div>
              </div>
              <div>
                <Button asChild>
                  <Link href="/blog/future-of-software-development">Read Article</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <section className="w-full py-6 md:py-8 lg:py-12 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Latest Articles</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                Stay up-to-date with our most recent publications
              </p>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Article 1 */}
            <Card className="flex flex-col h-full">
              <Image
                src="/placeholder.jpg?height=300&width=400"
                alt="Article 1"
                width={400}
                height={300}
                className="w-full object-cover h-48"
              />
              <CardHeader>
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm mb-2">Technology</div>
                <CardTitle>How AI is Transforming Software Development</CardTitle>
                <CardDescription>May 1, 2025 • 8 min read</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-sm text-muted-foreground">
                  Artificial intelligence is revolutionizing the way we build software. Learn how AI-powered tools are
                  enhancing developer productivity and code quality.
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" asChild>
                  <Link href="/blog/ai-transforming-software-development">Read More</Link>
                </Button>
              </CardFooter>
            </Card>

            {/* Article 2 */}
            <Card className="flex flex-col h-full">
              <Image
                src="/placeholder.jpg?height=300&width=400"
                alt="Article 2"
                width={400}
                height={300}
                className="w-full object-cover h-48"
              />
              <CardHeader>
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm mb-2">Business</div>
                <CardTitle>Digital Transformation: A Guide for Business Leaders</CardTitle>
                <CardDescription>April 28, 2025 • 12 min read</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-sm text-muted-foreground">
                  Navigate the complexities of digital transformation with our comprehensive guide for business leaders
                  looking to modernize their operations.
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" asChild>
                  <Link href="/blog/digital-transformation-guide">Read More</Link>
                </Button>
              </CardFooter>
            </Card>

            {/* Article 3 */}
            <Card className="flex flex-col h-full">
              <Image
                src="/placeholder.jpg?height=300&width=400"
                alt="Article 3"
                width={400}
                height={300}
                className="w-full object-cover h-48"
              />
              <CardHeader>
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm mb-2">Development</div>
                <CardTitle>The Rise of Microservices Architecture</CardTitle>
                <CardDescription>April 25, 2025 • 10 min read</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-sm text-muted-foreground">
                  Explore the benefits and challenges of microservices architecture and how it's changing the way we
                  design and deploy applications.
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" asChild>
                  <Link href="/blog/microservices-architecture">Read More</Link>
                </Button>
              </CardFooter>
            </Card>

            {/* Article 4 */}
            <Card className="flex flex-col h-full">
              <Image
                src="/placeholder.jpg?height=300&width=400"
                alt="Article 4"
                width={400}
                height={300}
                className="w-full object-cover h-48"
              />
              <CardHeader>
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm mb-2">Design</div>
                <CardTitle>UX Design Trends That Will Dominate 2025</CardTitle>
                <CardDescription>April 20, 2025 • 7 min read</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-sm text-muted-foreground">
                  Stay ahead of the curve with our roundup of the UX design trends that will shape digital experiences
                  in 2025 and beyond.
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" asChild>
                  <Link href="/blog/ux-design-trends">Read More</Link>
                </Button>
              </CardFooter>
            </Card>

            {/* Article 5 */}
            <Card className="flex flex-col h-full">
              <Image
                src="/placeholder.jpg?height=300&width=400"
                alt="Article 5"
                width={400}
                height={300}
                className="w-full object-cover h-48"
              />
              <CardHeader>
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm mb-2">Security</div>
                <CardTitle>Cybersecurity Best Practices for Software Development</CardTitle>
                <CardDescription>April 15, 2025 • 9 min read</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-sm text-muted-foreground">
                  Learn essential cybersecurity practices to protect your applications from vulnerabilities and threats
                  in an increasingly digital world.
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" asChild>
                  <Link href="/blog/cybersecurity-best-practices">Read More</Link>
                </Button>
              </CardFooter>
            </Card>

            {/* Article 6 */}
            <Card className="flex flex-col h-full">
              <Image
                src="/placeholder.jpg?height=300&width=400"
                alt="Article 6"
                width={400}
                height={300}
                className="w-full object-cover h-48"
              />
              <CardHeader>
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm mb-2">Cloud</div>
                <CardTitle>Cloud-Native Development: Benefits and Challenges</CardTitle>
                <CardDescription>April 10, 2025 • 11 min read</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-sm text-muted-foreground">
                  Discover the advantages and potential pitfalls of cloud-native development and how it's reshaping the
                  software industry.
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" asChild>
                  <Link href="/blog/cloud-native-development">Read More</Link>
                </Button>
              </CardFooter>
            </Card>
          </div>

          <div className="flex justify-center mt-12">
            <Button variant="outline" asChild>
              <Link href="/blog/archive">View All Articles</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="w-full py-6 md:py-8 lg:py-12">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Browse by Category</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                Find articles on topics that interest you
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            <Link
              href="/blog/category/technology"
              className="group flex flex-col items-center justify-center rounded-lg border p-4 text-center hover:bg-muted"
            >
              <div className="mb-2 rounded-full bg-muted p-2">
                <div className="h-8 w-8 flex items-center justify-center">T</div>
              </div>
              <h3 className="font-medium">Technology</h3>
              <p className="text-sm text-muted-foreground">Latest tech trends and innovations</p>
            </Link>
            <Link
              href="/blog/category/development"
              className="group flex flex-col items-center justify-center rounded-lg border p-4 text-center hover:bg-muted"
            >
              <div className="mb-2 rounded-full bg-muted p-2">
                <div className="h-8 w-8 flex items-center justify-center">D</div>
              </div>
              <h3 className="font-medium">Development</h3>
              <p className="text-sm text-muted-foreground">Coding tips and best practices</p>
            </Link>
            <Link
              href="/blog/category/design"
              className="group flex flex-col items-center justify-center rounded-lg border p-4 text-center hover:bg-muted"
            >
              <div className="mb-2 rounded-full bg-muted p-2">
                <div className="h-8 w-8 flex items-center justify-center">D</div>
              </div>
              <h3 className="font-medium">Design</h3>
              <p className="text-sm text-muted-foreground">UI/UX insights and inspiration</p>
            </Link>
            <Link
              href="/blog/category/business"
              className="group flex flex-col items-center justify-center rounded-lg border p-4 text-center hover:bg-muted"
            >
              <div className="mb-2 rounded-full bg-muted p-2">
                <div className="h-8 w-8 flex items-center justify-center">B</div>
              </div>
              <h3 className="font-medium">Business</h3>
              <p className="text-sm text-muted-foreground">Digital transformation strategies</p>
            </Link>
            <Link
              href="/blog/category/cloud"
              className="group flex flex-col items-center justify-center rounded-lg border p-4 text-center hover:bg-muted"
            >
              <div className="mb-2 rounded-full bg-muted p-2">
                <div className="h-8 w-8 flex items-center justify-center">C</div>
              </div>
              <h3 className="font-medium">Cloud</h3>
              <p className="text-sm text-muted-foreground">Cloud computing and infrastructure</p>
            </Link>
            <Link
              href="/blog/category/security"
              className="group flex flex-col items-center justify-center rounded-lg border p-4 text-center hover:bg-muted"
            >
              <div className="mb-2 rounded-full bg-muted p-2">
                <div className="h-8 w-8 flex items-center justify-center">S</div>
              </div>
              <h3 className="font-medium">Security</h3>
              <p className="text-sm text-muted-foreground">Cybersecurity and data protection</p>
            </Link>
            <Link
              href="/blog/category/ai-ml"
              className="group flex flex-col items-center justify-center rounded-lg border p-4 text-center hover:bg-muted"
            >
              <div className="mb-2 rounded-full bg-muted p-2">
                <div className="h-8 w-8 flex items-center justify-center">A</div>
              </div>
              <h3 className="font-medium">AI & ML</h3>
              <p className="text-sm text-muted-foreground">Artificial intelligence and machine learning</p>
            </Link>
            <Link
              href="/blog/category/mobile"
              className="group flex flex-col items-center justify-center rounded-lg border p-4 text-center hover:bg-muted"
            >
              <div className="mb-2 rounded-full bg-muted p-2">
                <div className="h-8 w-8 flex items-center justify-center">M</div>
              </div>
              <h3 className="font-medium">Mobile</h3>
              <p className="text-sm text-muted-foreground">Mobile development and app design</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="w-full py-6 md:py-8 lg:py-12 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Subscribe to Our Newsletter</h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
                Stay updated with our latest articles, insights, and company news.
              </p>
            </div>
            <div className="mx-auto w-full max-w-sm space-y-2">
              <form className="flex flex-col sm:flex-row gap-2">
                <Input type="email" placeholder="Enter your email" required className="flex-1" />
                <Button type="submit">Subscribe</Button>
              </form>
              <p className="text-xs text-muted-foreground">We respect your privacy. Unsubscribe at any time.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default withLoading(BlogPage);
