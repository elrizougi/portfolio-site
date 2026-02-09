import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProjectCard from "@/components/ProjectCard";
import BlogCard from "@/components/BlogCard";
import Footer from "@/components/Footer";
import { Button, buttonVariants } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Home() {
  const featuredProjects = [
    {
      title: "منصة التعليم الإلكتروني",
      description: "منصة تعليمية متكاملة تتيح للمدرسين إنشاء دورات وللطلاب متابعتها مع نظام اختبارات متقدم.",
      image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      tags: ["React", "Node.js", "MongoDB", "Socket.io"],
      demoUrl: "#",
      repoUrl: "#"
    },
    {
      title: "تطبيق إدارة المهام",
      description: "تطبيق إنتاجية يساعد الفرق على تنظيم مهامهم ومشاريعهم بكفاءة عالية مع دعم العمل الجماعي.",
      image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      tags: ["Next.js", "TypeScript", "Tailwind", "Supabase"],
      demoUrl: "#",
      repoUrl: "#"
    },
    {
      title: "لوحة تحكم تحليل البيانات",
      description: "لوحة تحكم تفاعلية تعرض تحليلات البيانات في الوقت الفعلي باستخدام رسوم بيانية متقدمة.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      tags: ["Vue.js", "D3.js", "Firebase", "Python"],
      demoUrl: "#",
      repoUrl: "#"
    }
  ];

  const latestPosts = [
    {
      id: "1",
      title: "مستقبل تطوير الويب في 2024",
      excerpt: "نظرة شاملة على أحدث التقنيات والاتجاهات التي ستشكل مستقبل تطوير الويب في العام القادم.",
      date: "10 أكتوبر 2023",
      readTime: "5 دقائق",
      category: "تطوير الويب"
    },
    {
      id: "2",
      title: "دليل المبتدئين لتعلم React",
      excerpt: "شرح مبسط للمفاهيم الأساسية في مكتبة React وكيفية البدء في بناء أول تطبيق لك.",
      date: "5 أكتوبر 2023",
      readTime: "8 دقائق",
      category: "React"
    },
    {
      id: "3",
      title: "أهمية تحسين محركات البحث (SEO)",
      excerpt: "لماذا يعتبر الـ SEO جزءاً لا يتجزأ من نجاح أي موقع إلكتروني وكيف تحسن موقعك.",
      date: "1 أكتوبر 2023",
      readTime: "6 دقائق",
      category: "التسويق الرقمي"
    }
  ];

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
