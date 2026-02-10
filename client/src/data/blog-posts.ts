export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  featured?: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "مستقبل تطوير الويب في 2024",
    excerpt: "نظرة شاملة على أحدث التقنيات والاتجاهات التي ستشكل مستقبل تطوير الويب في العام القادم.",
    date: "10 أكتوبر 2023",
    readTime: "5 دقائق",
    category: "تطوير الويب",
    featured: true
  },
  {
    id: "2",
    title: "دليل المبتدئين لتعلم React",
    excerpt: "شرح مبسط للمفاهيم الأساسية في مكتبة React وكيفية البدء في بناء أول تطبيق لك.",
    date: "5 أكتوبر 2023",
    readTime: "8 دقائق",
    category: "React",
    featured: true
  },
  {
    id: "3",
    title: "أهمية تحسين محركات البحث (SEO)",
    excerpt: "لماذا يعتبر الـ SEO جزءاً لا يتجزأ من نجاح أي موقع إلكتروني وكيف تحسن موقعك.",
    date: "1 أكتوبر 2023",
    readTime: "6 دقائق",
    category: "التسويق الرقمي",
    featured: true
  },
  {
    id: "4",
    title: "مقدمة في الذكاء الاصطناعي للمطورين",
    excerpt: "كيف يمكن لمطوري الويب الاستفادة من أدوات الذكاء الاصطناعي لتحسين إنتاجيتهم.",
    date: "28 سبتمبر 2023",
    readTime: "10 دقائق",
    category: "الذكاء الاصطناعي",
    featured: false
  },
  {
    id: "5",
    title: "أفضل ممارسات الأمان في تطبيقات الويب",
    excerpt: "نصائح وخطوات عملية لحماية تطبيقات الويب الخاصة بك من الثغرات الأمنية الشائعة.",
    date: "20 سبتمبر 2023",
    readTime: "7 دقائق",
    category: "الأمن السيبراني",
    featured: false
  },
  {
    id: "6",
    title: "كيف تبدأ العمل الحر (Freelancing)",
    excerpt: "دليل شامل للمطورين الراغبين في دخول عالم العمل الحر وتحقيق دخل إضافي.",
    date: "15 سبتمبر 2023",
    readTime: "12 دقيقة",
    category: "المسار المهني",
    featured: false
  }
];
