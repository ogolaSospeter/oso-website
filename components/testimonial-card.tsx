import Image from "next/image"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { QuoteIcon } from "lucide-react"

interface TestimonialCardProps {
  quote: string
  author: string
  position: string
  imageSrc: string
}

export default function TestimonialCard({ quote, author, position, imageSrc }: TestimonialCardProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <QuoteIcon className="h-8 w-8 text-accent opacity-50" />
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-muted-foreground">{quote}</p>
        <div className="flex items-center gap-4">
          <Image
            src={imageSrc || "/placeholder.svg"}
            alt={author}
            width={50}
            height={50}
            className="rounded-full object-cover"
          />
          <div>
            <p className="font-medium">{author}</p>
            <p className="text-sm text-muted-foreground">{position}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
