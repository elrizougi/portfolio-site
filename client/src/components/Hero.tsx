import { ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "wouter";
import { cn } from "@/lib/utils";

export default function Hero() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      <div className="container px-4 md:px-6 relative z-10">
        <div className="flex flex-col items-start gap-6 max-w-3xl">
          <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">
            مرحباً بك في موقعي الشخصي 👋
          </div>
          <h1 className="font-heading text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            أبني <span className="text-primary">مشاريع رقمية</span> تترك أثراً.
          </h1>
          <p className="max-w-[700px] text-muted-foreground text-lg sm:text-xl font-light leading-relaxed">
            أنا مطور برمجيات شغوف بتحويل الأفكار إلى واقع. أتخصص في بناء تطبيقات الويب الحديثة، 
            وحل المشكلات التقنية المعقدة، وتقديم تجربة مستخدم استثنائية.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full sm:w-auto">
            <Link 
              href="/projects" 
              className={cn(buttonVariants({ size: "lg" }), "gap-2 w-full sm:w-auto text-base")}
            >
              تصفح المشاريع <ArrowLeft className="h-4 w-4" />
            </Link>
            <Link 
              href="/resume" 
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-full sm:w-auto text-base")}
            >
              السيرة الذاتية
            </Link>
          </div>
        </div>
      </div>
      
      {/* Background Decorative Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-accent/10 rounded-full blur-3xl -z-10 pointer-events-none" />
    </section>
  );
}
