import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogCard from "@/components/BlogCard";

export default function Blog() {
  const posts = [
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
    },
    {
      id: "4",
      title: "مقدمة في الذكاء الاصطناعي للمطورين",
      excerpt: "كيف يمكن لمطوري الويب الاستفادة من أدوات الذكاء الاصطناعي لتحسين إنتاجيتهم.",
      date: "28 سبتمبر 2023",
      readTime: "10 دقائق",
      category: "الذكاء الاصطناعي"
    },
    {
      id: "5",
      title: "أفضل ممارسات الأمان في تطبيقات الويب",
      excerpt: "نصائح وخطوات عملية لحماية تطبيقات الويب الخاصة بك من الثغرات الأمنية الشائعة.",
      date: "20 سبتمبر 2023",
      readTime: "7 دقائق",
      category: "الأمن السيبراني"
    },
    {
      id: "6",
      title: "كيف تبدأ العمل الحر (Freelancing)",
      excerpt: "دليل شامل للمطورين الراغبين في دخول عالم العمل الحر وتحقيق دخل إضافي.",
      date: "15 سبتمبر 2023",
      readTime: "12 دقيقة",
      category: "المسار المهني"
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      
      <main className="py-20">
        <div className="container px-4 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h1 className="text-4xl font-heading font-bold mb-4">المدونة</h1>
            <p className="text-muted-foreground text-lg">
              أشارك هنا أفكاري وتجاربي في عالم البرمجة والتقنية. ستجد مقالات تعليمية ونصائح تقنية.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <BlogCard key={post.id} {...post} />
            ))}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
