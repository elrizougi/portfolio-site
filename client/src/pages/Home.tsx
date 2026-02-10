import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProjectCard from "@/components/ProjectCard";
import BlogCard from "@/components/BlogCard";
import Footer from "@/components/Footer";
import { Button, buttonVariants } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { projects } from "@/data/projects";
import { blogPosts } from "@/data/blog-posts";

export default function Home() {
  // Get only the featured projects (first 3 or marked as featured)
  const featuredProjects = projects.filter(p => p.featured).slice(0, 3);
  const latestPosts = blogPosts.slice(0, 3);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Featured Projects Section */}
        <section className="py-20 bg-muted/30">
          <div className="container px-4 md:px-8">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-3xl font-heading font-bold mb-2">أحدث المشاريع</h2>
                <p className="text-muted-foreground">بعض من أعمالي المميزة التي قمت بتطويرها مؤخراً</p>
              </div>
              <Link href="/projects" className={cn(buttonVariants({ variant: "ghost" }), "hidden sm:flex gap-2")}>
                عرض الكل <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProjects.map((project, index) => (
                <ProjectCard key={index} {...project} />
              ))}
            </div>
            
            <div className="mt-8 text-center sm:hidden">
              <Link href="/projects" className={cn(buttonVariants({ variant: "outline" }), "w-full")}>
                عرض كل المشاريع
              </Link>
            </div>
          </div>
        </section>
        
        {/* Latest Blog Posts Section */}
        <section className="py-20">
          <div className="container px-4 md:px-8">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-3xl font-heading font-bold mb-2">من المدونة</h2>
                <p className="text-muted-foreground">أفكار ومقالات حول البرمجة والتقنية</p>
              </div>
              <Link href="/blog" className={cn(buttonVariants({ variant: "ghost" }), "hidden sm:flex gap-2")}>
                عرض المدونة <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {latestPosts.map((post) => (
                <BlogCard key={post.id} {...post} />
              ))}
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
