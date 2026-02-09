import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";

export default function Projects() {
  const allProjects = [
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
    },
    {
      title: "متجر إلكتروني متكامل",
      description: "متجر إلكتروني حديث يدعم بوابات الدفع المتعددة وإدارة المخزون وتتبع الطلبات.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      tags: ["Shopify", "Liquid", "JavaScript", "SCSS"],
      demoUrl: "#",
      repoUrl: "#"
    },
    {
      title: "تطبيق محادثة فوري",
      description: "تطبيق دردشة آمن ومشفر يتيح التواصل الفوري بين المستخدمين ومشاركة الملفات.",
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      tags: ["Flutter", "Dart", "Firebase", "WebRTC"],
      demoUrl: "#",
      repoUrl: "#"
    },
    {
      title: "موقع شركة عقارية",
      description: "موقع تعريفي لشركة عقارية مع نظام بحث متقدم عن العقارات وعرض الصور بتقنية 360 درجة.",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      tags: ["WordPress", "PHP", "jQuery", "MySQL"],
      demoUrl: "#",
      repoUrl: "#"
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      
      <main className="py-20">
        <div className="container px-4 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h1 className="text-4xl font-heading font-bold mb-4">أعمالي ومشاريعي</h1>
            <p className="text-muted-foreground text-lg">
              مجموعة مختارة من المشاريع التي قمت بتنفيذها. تغطي هذه المشاريع مجالات مختلفة من تطوير الويب وتطبيقات الهاتف.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allProjects.map((project, index) => (
              <ProjectCard key={index} {...project} />
            ))}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
