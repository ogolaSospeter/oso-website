"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Briefcase,
  Users,
  MessageSquare,
  FileText,
  Settings,
  Mail,
  Building2,
  Star,
  UserCircle,
  Newspaper,
  PlusCircle,
  ListOrdered,
  Edit2,
  UserPlus,
  FolderPlus,
} from "lucide-react";
import { useAuth } from "@/lib/auth-context"
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { AuthProvider } from "@/components/AuthProvider";
import { cn } from "@/lib/utils"
import { Poppins } from "next/font/google";
import LoadingSpinner from "@/components/LoadingSpinner";


const dashboardItems = [
  {
    title: "Jobs Management",
    description: "Manage job listings and applications",
    icon: Briefcase,
    color: "text-blue-500",
    actions: [
      {
        title: "Add New Job",
        href: "/admin/post-job",
        icon: PlusCircle,
        description: "Create a new job listing",
      },
      {
        title: "View Applicants",
        href: "/admin/applications",
        icon: ListOrdered,
        description: "Review job applications",
      },
      {
        title: "Edit Jobs",
        href: "/admin/edit-jobs",
        icon: Edit2,
        description: "Modify existing job listings",
      },
    ],
  },
  {
    title: "Team Management",
    description: "Manage team members and roles",
    icon: Users,
    color: "text-green-500",
    actions: [
      {
        title: "View Team",
        href: "/admin/team",
        icon: Users,
        description: "Browse team members",
      },
      {
        title: "Add Member",
        href: "/admin/team/add",
        icon: UserPlus,
        description: "Add new team member",
      },
    ],
  },
  {
    title: "Projects",
    description: "Manage portfolio projects",
    icon: Building2,
    color: "text-orange-500",
    actions: [
      {
        title: "View Projects",
        href: "/admin/projects",
        icon: Building2,
        description: "Browse all projects",
      },
      {
        title: "Add Project",
        href: "/admin/projects/add",
        icon: FolderPlus,
        description: "Create new project",
      },
    ],
  },
  {
    title: "Testimonials",
    description: "Manage client and employee testimonials",
    icon: MessageSquare,
    href: "/admin/testimonials",
    color: "text-purple-500",
  },
  {
    title: "Services",
    description: "Manage company services",
    icon: Star,
    href: "/admin/services",
    color: "text-yellow-500",
  },
  {
    title: "Blog",
    description: "Manage blog posts and content",
    icon: Newspaper,
    href: "/admin/blog",
    color: "text-red-500",
  },
  {
    title: "Contact",
    description: "Manage contact form submissions",
    icon: Mail,
    href: "/admin/contact",
    color: "text-pink-500",
  },
  {
    title: "Settings",
    description: "Configure website settings",
    icon: Settings,
    href: "/admin/settings",
    color: "text-gray-500",
  },
];

export default function AdminDashboard() {
  const { user, loading } = useAuth();
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      toast({
        title: "Unauthorized",
        description: "You must be Logged in as an Administrator to access the Admin Dashboard.",
        variant: "destructive",
      })
      return router.push("/login");
    }
  }, [user, loading, router]);

  if (loading) {
    return LoadingSpinner();
  }

  if (!user) {
    return null;
  }

  return (
   
        <AuthProvider>
    <div className="container mx-auto py-8 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex items-center gap-3"
      >
        <UserCircle className="w-8 h-8 text-primary" />
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {dashboardItems.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card className="h-full hover:shadow-lg transition-shadow duration-200">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-lg bg-muted ${item.color}`}>
                    <item.icon className="w-6 h-6" />
          </div>
                  <div>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                    <CardDescription>{item.description}</CardDescription>
          </div>
        </div>
              </CardHeader>
              {item.actions && (
                <CardContent className="pt-4 space-y-2">
                  {item.actions.map((action) => (
                    <Link
                      key={action.href}
                      href={action.href}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted transition-colors"
                    >
                      <div className={`p-2 rounded-lg bg-muted ${item.color}`}>
                        <action.icon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{action.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {action.description}
                        </p>
                      </div>
                    </Link>
                  ))}
                </CardContent>
              )}
              {!item.actions && (
                <CardContent className="pt-4">
                  <Link
                    href={item.href}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    <item.icon className="w-4 h-4" />
                    View {item.title}
                  </Link>
                </CardContent>
              )}
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
      </AuthProvider>
   
  );
}