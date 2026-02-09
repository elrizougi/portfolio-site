import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, GraduationCap, Code2, Award } from "lucide-react";

export default function Resume() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      
      <main className="py-20">
        <div className="container px-4 md:px-8 max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-heading font-bold mb-4">السيرة الذاتية</h1>
            <p className="text-muted-foreground text-lg">
              رحلتي المهنية والتعليمية والمهارات التي اكتسبتها خلال مسيرتي
            </p>
          </div>
          
          <div className="space-y-12">
            {/* Experience Section */}
            <section>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  <Briefcase className="h-6 w-6" />
                </div>
                <h2 className="text-2xl font-heading font-bold">الخبرة العملية</h2>
              </div>
              
              <div className="space-y-6 relative border-r border-border pr-8 mr-3">
                <div className="relative">
                  <div className="absolute -right-[39px] top-1 h-5 w-5 rounded-full border-4 border-background bg-primary" />
                  <Card className="bg-card/50">
                    <CardHeader>
                      <div className="flex justify-between items-start flex-wrap gap-2">
                        <div>
                          <CardTitle className="text-xl font-heading">مطور واجهات أمامية أول</CardTitle>
                          <p className="text-primary font-medium mt-1">شركة تقنية متطورة</p>
                        </div>
                        <Badge variant="outline">2022 - الآن</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="list-disc list-inside text-muted-foreground space-y-2">
                        <li>قيادة فريق الواجهات الأمامية لتطوير منصة SaaS رئيسية.</li>
                        <li>تحسين أداء الموقع بنسبة 40% باستخدام تقنيات التحميل الحديثة.</li>
                        <li>إدخال معايير اختبار جديدة قللت من الأخطاء البرمجية بنسبة 25%.</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="relative">
                  <div className="absolute -right-[39px] top-1 h-5 w-5 rounded-full border-4 border-background bg-muted-foreground" />
                  <Card className="bg-card/50">
                    <CardHeader>
                      <div className="flex justify-between items-start flex-wrap gap-2">
                        <div>
                          <CardTitle className="text-xl font-heading">مطور ويب شامل</CardTitle>
                          <p className="text-primary font-medium mt-1">وكالة إبداعية رقمية</p>
                        </div>
                        <Badge variant="outline">2019 - 2022</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="list-disc list-inside text-muted-foreground space-y-2">
                        <li>تطوير أكثر من 15 موقع وتطبيق ويب للعملاء من مختلف القطاعات.</li>
                        <li>العمل بشكل مباشر مع المصممين والعملاء لضمان تلبية المتطلبات.</li>
                        <li>بناء أنظمة إدارة محتوى مخصصة باستخدام PHP و Laravel.</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </section>
            
            {/* Education Section */}
            <section>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <h2 className="text-2xl font-heading font-bold">التعليم</h2>
              </div>
              
              <div className="space-y-6 relative border-r border-border pr-8 mr-3">
                <div className="relative">
                  <div className="absolute -right-[39px] top-1 h-5 w-5 rounded-full border-4 border-background bg-primary" />
                  <Card className="bg-card/50">
                    <CardHeader>
                      <div className="flex justify-between items-start flex-wrap gap-2">
                        <div>
                          <CardTitle className="text-xl font-heading">بكالوريوس علوم الحاسب</CardTitle>
                          <p className="text-primary font-medium mt-1">جامعة القاهرة</p>
                        </div>
                        <Badge variant="outline">2015 - 2019</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">
                        تخصص في هندسة البرمجيات والذكاء الاصطناعي. تخرجت بتقدير امتياز مع مرتبة الشرف.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </section>
            
            {/* Skills Section */}
            <section>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  <Code2 className="h-6 w-6" />
                </div>
                <h2 className="text-2xl font-heading font-bold">المهارات التقنية</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-card/50">
                  <CardHeader>
                    <CardTitle className="text-lg font-heading">لغات البرمجة</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-2">
                    {["JavaScript", "TypeScript", "Python", "PHP", "Go", "SQL"].map(skill => (
                      <Badge key={skill} variant="secondary">{skill}</Badge>
                    ))}
                  </CardContent>
                </Card>
                
                <Card className="bg-card/50">
                  <CardHeader>
                    <CardTitle className="text-lg font-heading">أطر العمل والمكتبات</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-2">
                    {["React", "Next.js", "Vue.js", "Laravel", "Django", "Tailwind CSS"].map(skill => (
                      <Badge key={skill} variant="secondary">{skill}</Badge>
                    ))}
                  </CardContent>
                </Card>
                
                <Card className="bg-card/50">
                  <CardHeader>
                    <CardTitle className="text-lg font-heading">الأدوات والتقنيات</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-2">
                    {["Git", "Docker", "AWS", "Figma", "Jira", "Linux"].map(skill => (
                      <Badge key={skill} variant="secondary">{skill}</Badge>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </section>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
