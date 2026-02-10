import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProjectCard from "@/components/ProjectCard";
import BlogCard from "@/components/BlogCard";
import Footer from "@/components/Footer";
import { Button, buttonVariants } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n";
import { useData } from "@/lib/data-context";

export default function Home() {
  const { t, language, isRTL } = useLanguage();
  const { projects, blogPosts } = useData();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;
  
  // Get only the featured projects (first 3 or marked as featured)
  const featuredProjects = projects.filter(p => p.featured).slice(0, 3);
  const latestPosts = blogPosts.slice(0, 3);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Services Section (Featured Projects) */}
        <section className="py-20 bg-muted/30">
          <div className="container px-4 md:px-8">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-3xl font-heading font-bold mb-2">{t('section.services.title')}</h2>
                <p className="text-muted-foreground">{t('section.services.subtitle')}</p>
              </div>
              <Link href="/projects" className={cn(buttonVariants({ variant: "ghost" }), "hidden sm:flex gap-2")}>
                {t('section.services.viewAll')} <ArrowIcon className="h-4 w-4" />
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProjects.map((project) => (
                <ProjectCard 
                  key={project.id} 
                  {...project} 
                  demoUrl={project.demoUrl || undefined}
                  repoUrl={project.repoUrl || undefined}
                  title={language === 'ar' ? project.title : project.titleEn}
                  description={language === 'ar' ? project.description : project.descriptionEn}
                />
              ))}
            </div>
            
            <div className="mt-8 text-center sm:hidden">
              <Link href="/projects" className={cn(buttonVariants({ variant: "outline" }), "w-full")}>
                {t('section.services.viewAll')}
              </Link>
            </div>
          </div>
        </section>
        
        {/* Blog Section */}
        <section className="py-20">
          <div className="container px-4 md:px-8">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-3xl font-heading font-bold mb-2">{t('section.blog.title')}</h2>
                <p className="text-muted-foreground">{t('section.blog.subtitle')}</p>
              </div>
              <Link href="/blog" className={cn(buttonVariants({ variant: "ghost" }), "hidden sm:flex gap-2")}>
                {t('section.blog.viewAll')} <ArrowIcon className="h-4 w-4" />
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {latestPosts.map((post) => (
                <BlogCard 
                  key={post.id} 
                  {...post}
                  title={language === 'ar' ? post.title : post.titleEn}
                  excerpt={language === 'ar' ? post.excerpt : post.excerptEn}
                  date={language === 'ar' ? post.date : post.dateEn}
                  readTime={language === 'ar' ? post.readTime : post.readTimeEn}
                  category={language === 'ar' ? post.category : post.categoryEn}
                />
              ))}
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
