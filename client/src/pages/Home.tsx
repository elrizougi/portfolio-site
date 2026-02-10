import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";
import BlogCard from "@/components/BlogCard";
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
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 overflow-hidden">
          <div className="container px-4 md:px-6 relative z-10">
            <div className="flex flex-col items-start gap-6 max-w-3xl">
              <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">
                مرحباً بك في موقعي الشخصي 👋
              </div>
              <h1 className="font-heading text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                تحويل <span className="text-primary">البيانات المعقدة</span> إلى قرارات ذكية.
              </h1>
              <p className="max-w-[700px] text-muted-foreground text-lg sm:text-xl font-light leading-relaxed">
                نقدم حلولاً مرنة ومبتكرة مصممة خصيصاً لاحتياجات عملك، مما يساعدك على تعزيز الكفاءة، زيادة الإنتاجية، وتحقيق نمو مستدام في سوق تنافسي.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full sm:w-auto">
                <Link 
                  href="/projects" 
                  className={cn(buttonVariants({ size: "lg" }), "gap-2 w-full sm:w-auto text-base")}
                >
                  تصفح خدماتنا <ArrowLeft className="h-4 w-4" />
                </Link>
                <Link 
                  href="/resume" 
                  className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-full sm:w-auto text-base")}
                >
                  من نحن
                </Link>
              </div>
            </div>
          </div>
          
          {/* Background Decorative Elements */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none" />
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-accent/10 rounded-full blur-3xl -z-10 pointer-events-none" />
        </section>
        
        {/* Services Section (Featured Projects) */}
        <section className="py-20 bg-muted/30">
          <div className="container px-4 md:px-8">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-3xl font-heading font-bold mb-2">خدماتنا وحلولنا</h2>
                <p className="text-muted-foreground">نقدم مجموعة واسعة من خدمات تحليل البيانات وذكاء الأعمال</p>
              </div>
              <Link href="/projects" className={cn(buttonVariants({ variant: "ghost" }), "hidden sm:flex gap-2")}>
                عرض كل الخدمات <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProjects.map((project, index) => (
                <ProjectCard key={index} {...project} />
              ))}
            </div>
            
            <div className="mt-8 text-center sm:hidden">
              <Link href="/projects" className={cn(buttonVariants({ variant: "outline" }), "w-full")}>
                عرض كل الخدمات
              </Link>
            </div>
          </div>
        </section>
        
        {/* Blog Section */}
        <section className="py-20">
          <div className="container px-4 md:px-8">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-3xl font-heading font-bold mb-2">أحدث المقالات والتحليلات</h2>
                <p className="text-muted-foreground">رؤى معمقة في عالم البيانات والتسويق الرقمي</p>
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
