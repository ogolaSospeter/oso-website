"use client"

import { useEffect, useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AddTestimonialForm } from "../components/AddTestimonialForm"
import { TestimonialsList } from "../components/TestimonialsList"
import { motion } from "framer-motion"
import { MessageSquare } from "lucide-react"
import LoadingSpinner from "@/components/LoadingSpinner"
import { type } from "os"

export default function TestimonialsPage() {
  const [activeTab, setActiveTab] = useState("client")
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);


  useEffect(() => {
    // Simulate fetching data
    const fetchData = async () => {
      try {
        // Simulate a delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        // Here you would typically fetch your testimonials data
      } catch (err) {
        setError("Failed to load testimonials");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);


  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="container mx-auto py-8 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex items-center gap-3"
      >
        <MessageSquare className="w-8 h-8 text-primary" />
        <h1 className="text-3xl font-bold">Manage Testimonials</h1>
      </motion.div>
      
      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="space-y-8"
      >
        <TabsList className="grid w-full grid-cols-2 lg:w-[400px]">
          <TabsTrigger value="client">Client Testimonials</TabsTrigger>
          <TabsTrigger value="employee">Employee Testimonials</TabsTrigger>
        </TabsList>

        <TabsContent value="client" className="space-y-8">
          <AddTestimonialForm type="client" />
          <TestimonialsList type="client" />
        </TabsContent>

        <TabsContent value="employee" className="space-y-8">
          <AddTestimonialForm type="employee" />
          <TestimonialsList type="employee" />
        </TabsContent>
      </Tabs>
    </div>
  )
}
