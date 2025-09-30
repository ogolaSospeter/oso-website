"use client"

import { useState } from "react"
import { useToast } from "@/hooks/use-toast"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import { Loader2, PlusCircle } from "lucide-react"

interface AddTestimonialFormProps {
  onSuccess?: () => void
  type: "client" | "employee"
}

export function AddTestimonialForm({ onSuccess, type }: AddTestimonialFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)

    const formData = new FormData(e.currentTarget)
    const data = {
      type,
      ...(type === "client"
        ? {
            author: formData.get("author") as string,
            position: formData.get("position") as string,
            quote: formData.get("quote") as string,
            imageSrc: formData.get("imageSrc") as string,
          }
        : {
            name: formData.get("name") as string,
            role: formData.get("role") as string,
            content: formData.get("content") as string,
            image: formData.get("image") as string,
          }),
    }

    try {
      const response = await fetch("/api/testimonials", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        throw new Error("Failed to add testimonial")
      }

      toast({
        title: "Success",
        description: "Testimonial added successfully",
        variant: "success",
      })

      e.currentTarget.reset()
      onSuccess?.()
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add testimonial. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="border-2 border-dashed hover:border-primary/50 transition-colors">
        <CardHeader className="bg-muted/50">
          <CardTitle className="flex items-center gap-2">
            <PlusCircle className="w-5 h-5 text-primary" />
            Add New {type === "client" ? "Client" : "Employee"} Testimonial
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor={type === "client" ? "author" : "name"} className="text-sm font-medium">
                  {type === "client" ? "Author Name" : "Employee Name"}
                </Label>
                <Input
                  id={type === "client" ? "author" : "name"}
                  name={type === "client" ? "author" : "name"}
                  required
                  placeholder={type === "client" ? "John Smith" : "Jane Doe"}
                  className="bg-background"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor={type === "client" ? "position" : "role"} className="text-sm font-medium">
                  {type === "client" ? "Position" : "Role"}
                </Label>
                <Input
                  id={type === "client" ? "position" : "role"}
                  name={type === "client" ? "position" : "role"}
                  required
                  placeholder={type === "client" ? "CEO, Company Inc." : "Senior Developer"}
                  className="bg-background"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor={type === "client" ? "quote" : "content"} className="text-sm font-medium">
                {type === "client" ? "Quote" : "Testimonial"}
              </Label>
              <Textarea
                id={type === "client" ? "quote" : "content"}
                name={type === "client" ? "quote" : "content"}
                required
                placeholder="Enter the testimonial content..."
                className="min-h-[120px] bg-background resize-none"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor={type === "client" ? "imageSrc" : "image"} className="text-sm font-medium">
                Image URL
              </Label>
              <Input
                id={type === "client" ? "imageSrc" : "image"}
                name={type === "client" ? "imageSrc" : "image"}
                required
                placeholder={type === "client" ? "/path/to/image.jpg" : "employee-name.jpg"}
                className="bg-background"
              />
              <p className="text-xs text-muted-foreground">
                {type === "client" 
                  ? "Recommended: Square image (1:1 ratio) with minimum dimensions of 200x200px"
                  : "Enter the filename only (e.g., john-doe.jpg). Images should be placed in the /public/images/employees/ directory."}
              </p>
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={isLoading}
              size="lg"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Adding...
                </>
              ) : (
                <>
                  <PlusCircle className="w-4 h-4 mr-2" />
                  Add Testimonial
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  )
} 