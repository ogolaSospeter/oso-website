"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import Image from "next/image"
import { motion } from "framer-motion"
import { Loader2, Trash2 } from "lucide-react"
import LoadingSpinner from "@/components/LoadingSpinner"

interface Testimonial {
  id: string
  name: string
  role: string
  content: string
  image: string
  imageSrc: string
  author: string
  position: string
  quote: string
  type: "client" | "employee"
}

interface TestimonialsListProps {
  type: "client" | "employee"
}

export function TestimonialsList({ type }: TestimonialsListProps) {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const { toast } = useToast()

  const fetchTestimonials = async () => {
    try {
      const response = await fetch("/api/testimonials")
      const data = await response.json()
      setTestimonials(data[`${type}Testimonials`].map((t: any) => ({ ...t, type })))
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch testimonials",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchTestimonials()
  }, [type])

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/testimonials/${id}?type=${type}`, {
        method: "DELETE",
      })

      if (!response.ok) {
        throw new Error("Failed to delete testimonial")
      }

      toast({
        title: "Success",
        description: "Testimonial deleted successfully",
        variant: "success",
      })

      fetchTestimonials()
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete testimonial",
        variant: "destructive",
      })
    }
  }

  const getImageSrc = (testimonial: Testimonial) => {
    if (type === "client") {
      return testimonial.imageSrc.startsWith("https") 
        ? testimonial.imageSrc 
        : `/images/clients/${testimonial.imageSrc}`
    }
    return testimonial.image.startsWith("https")
      ? testimonial.image
      : `/images/employees/${testimonial.image}`
  }

  if (isLoading) {
    return LoadingSpinner();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">
          {type === "client" ? "Client" : "Employee"} Testimonials
        </h2>
        <div className="text-sm text-muted-foreground">
          {testimonials.length} {testimonials.length === 1 ? "testimonial" : "testimonials"}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={testimonial.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardHeader className="bg-muted/50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-primary">
                      <Image
                        src={getImageSrc(testimonial)}
                        alt={type === "client" ? testimonial.author : testimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <CardTitle className="text-lg">
                        {type === "client" ? testimonial.author : testimonial.name}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {type === "client" ? testimonial.position : testimonial.role}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive hover:text-destructive/90 hover:bg-destructive/10"
                    onClick={() => handleDelete(testimonial.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-10">
                <p className="text-sm text-muted-foreground italic">
                  "{type === "client" ? testimonial.quote : testimonial.content}"
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {testimonials.length === 0 && (
        <div className="text-center py-12 bg-muted/50 rounded-lg">
          <p className="text-muted-foreground">
            No {type} testimonials found. Add your first one above!
          </p>
        </div>
      )}
    </div>
  )
} 