export interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  demoUrl?: string;
  repoUrl?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: "منصة التعليم الإلكتروني",
    description: "منصة تعليمية متكاملة تتيح للمدرسين إنشاء دورات وللطلاب متابعتها مع نظام اختبارات متقدم.",
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    tags: ["React", "Node.js", "MongoDB", "Socket.io"],
    demoUrl: "#",
    repoUrl: "#",
    featured: true
  },
  {
    title: "تطبيق إدارة المهام",
    description: "تطبيق إنتاجية يساعد الفرق على تنظيم مهامهم ومشاريعهم بكفاءة عالية مع دعم العمل الجماعي.",
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    tags: ["Next.js", "TypeScript", "Tailwind", "Supabase"],
    demoUrl: "#",
    repoUrl: "#",
    featured: true
  },
  {
    title: "لوحة تحكم تحليل البيانات",
    description: "لوحة تحكم تفاعلية تعرض تحليلات البيانات في الوقت الفعلي باستخدام رسوم بيانية متقدمة.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    tags: ["Vue.js", "D3.js", "Firebase", "Python"],
    demoUrl: "#",
    repoUrl: "#",
    featured: true
  },
  {
    title: "متجر إلكتروني متكامل",
    description: "متجر إلكتروني حديث يدعم بوابات الدفع المتعددة وإدارة المخزون وتتبع الطلبات.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    tags: ["Shopify", "Liquid", "JavaScript", "SCSS"],
    demoUrl: "#",
    repoUrl: "#",
    featured: false
  },
  {
    title: "تطبيق محادثة فوري",
    description: "تطبيق دردشة آمن ومشفر يتيح التواصل الفوري بين المستخدمين ومشاركة الملفات.",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    tags: ["Flutter", "Dart", "Firebase", "WebRTC"],
    demoUrl: "#",
    repoUrl: "#",
    featured: false
  },
  {
    title: "موقع شركة عقارية",
    description: "موقع تعريفي لشركة عقارية مع نظام بحث متقدم عن العقارات وعرض الصور بتقنية 360 درجة.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    tags: ["WordPress", "PHP", "jQuery", "MySQL"],
    demoUrl: "#",
    repoUrl: "#",
    featured: false
  }
];
