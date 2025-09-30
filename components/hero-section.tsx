import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"

interface HeroSectionProps {
  title: string
  description: string
  primaryButtonText?: string
  primaryButtonLink?: string
  secondaryButtonText?: string
  secondaryButtonLink?: string
  imageSrc?: string
  imageAlt?: string
  showImage?: boolean
  centered?: boolean
}

export default function HeroSection({
  title,
  description,
  primaryButtonText,
  primaryButtonLink = "/contact",
  secondaryButtonText,
  secondaryButtonLink = "/services",
  imageSrc = "/placeholder.svg?height=500&width=500",
  imageAlt = "Hero Image",
  showImage = true,
  centered = false,
}: HeroSectionProps) {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-radial from-background to-muted">
      <div className="container px-4 md:px-6">
        {centered ? (
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2 max-w-3xl">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">{title}</h1>
              <p className="max-w-[900px] text-muted-foreground md:text-xl">{description}</p>
            </div>
            {(primaryButtonText || secondaryButtonText) && (
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                {primaryButtonText && (
                  <Button asChild size="lg" className="bg-gold hover:bg-gold/90 text-foreground">
                    <Link href={primaryButtonLink}>{primaryButtonText}</Link>
                  </Button>
                )}
                {secondaryButtonText && (
                  <Button
                    variant="outline"
                    size="lg"
                    asChild
                    className="border-classic-blue text-classic-blue hover:bg-classic-blue/10"
                  >
                    <Link href={secondaryButtonLink}>{secondaryButtonText}</Link>
                  </Button>
                )}
              </div>
            )}
            {showImage && (
              <div className="mt-8">
                <Image
                  src={imageSrc || "/placeholder.svg"}
                  alt={imageAlt}
                  width={600}
                  height={400}
                  className="rounded-lg object-cover mx-auto"
                  priority
                />
              </div>
            )}
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">{title}</h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">{description}</p>
              </div>
              {(primaryButtonText || secondaryButtonText) && (
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  {primaryButtonText && (
                    <Button asChild size="lg" className="bg-gold hover:bg-gold/90 text-foreground">
                      <Link href={primaryButtonLink}>{primaryButtonText}</Link>
                    </Button>
                  )}
                  {secondaryButtonText && (
                    <Button
                      variant="outline"
                      size="lg"
                      asChild
                      className="border-classic-blue text-classic-blue hover:bg-classic-blue/10"
                    >
                      <Link href={secondaryButtonLink}>{secondaryButtonText}</Link>
                    </Button>
                  )}
                </div>
              )}
            </div>
            {showImage && (
              <div className="mx-auto lg:ml-auto">
                <Image
                  src={imageSrc || "/logo.webp"}
                  alt={imageAlt}
                  width={500}
                  height={500}
                  className="rounded-lg object-cover"
                  priority
                />
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
