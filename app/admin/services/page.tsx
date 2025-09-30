"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { PlusCircle, Edit2, Trash2, Star } from "lucide-react"
import { AddServiceDialog } from "../components/services/AddServiceDialog"
import { DeleteServiceDialog } from "../components/services/DeleteServiceDialog"
import { EditServiceDialog } from "../components/services/EditServiceDialog"

interface Service {
  id: string
  slug: string
  title: string
  description: string
  overview: string | null
  benefits: string | null
  process: string | null
  technologies: string | null
  icon: string | null
  image: string | null
}

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [selectedService, setSelectedService] = useState<Service | null>(null)
  const { toast } = useToast()

  const fetchServices = async () => {
    try {
      const response = await fetch("/api/admin/services")
      const data = await response.json()
      setServices(data)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch services",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchServices()
  }, [])

  const handleEdit = (service: Service) => {
    setSelectedService(service)
    setIsEditDialogOpen(true)
  }

  const handleDelete = (service: Service) => {
    setSelectedService(service)
    setIsDeleteDialogOpen(true)
  }

  return (
    <div className="container mx-auto py-8 space-y-8">
      <div className="flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center gap-3"
        >
          <Star className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold">Services Management</h1>
        </motion.div>
        <Button onClick={() => setIsAddDialogOpen(true)}>
          <PlusCircle className="w-4 h-4 mr-2" />
          Add New Service
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card className="h-full hover:shadow-lg transition-shadow duration-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {service.icon && (
                      <div className="p-2 rounded-lg bg-muted text-primary">
                        <Star className="w-5 h-5" />
                      </div>
                    )}
                    <CardTitle className="text-lg">{service.title}</CardTitle>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleEdit(service)}
                      className="text-muted-foreground hover:text-primary"
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(service)}
                      className="text-destructive hover:text-destructive/90 hover:bg-destructive/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {service.description}
                </p>
                {service.overview && (
                  <p className="text-sm text-muted-foreground mt-2 line-clamp-1">
                    {service.overview}
                  </p>
                )}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <AddServiceDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onSuccess={fetchServices}
      />

      {selectedService && (
        <>
          <EditServiceDialog
            service={selectedService}
            open={isEditDialogOpen}
            onOpenChange={setIsEditDialogOpen}
            onSuccess={fetchServices}
          />
          <DeleteServiceDialog
            service={selectedService}
            open={isDeleteDialogOpen}
            onOpenChange={setIsDeleteDialogOpen}
            onSuccess={fetchServices}
          />
        </>
      )}
    </div>
  )
} 