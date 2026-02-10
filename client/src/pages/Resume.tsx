import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Code2, LineChart, Award, CheckCircle2 } from "lucide-react";

export default function Resume() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      
      <main className="py-20">
        <div className="container px-4 md:px-8 max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-heading font-bold mb-4">من نحن</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              فريق من الخبراء المتمرسين نعمل مع شركات عالمية، نتميز بالشغف والتفاني في كل ما نقوم به.
            </p>
          </div>
          
          <div className="space-y-16">
            {/* Who We Are Section */}
            <section>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  <Users className="h-6 w-6" />
                </div>
                <h2 className="text-2xl font-heading font-bold">هويتنا</h2>
              </div>
              
              <Card className="bg-card/50 border-none shadow-none">
                <CardContent className="px-0">
                  <p className="text-lg leading-relaxed text-muted-foreground">
                    نحن لا نخاف التحديات؛ بل نراها فرصاً للنمو والتطور، مما يدفعنا دائماً لتقديم الأفضل. 
                    نحن متعلمون مدى الحياة، ملتزمون بتطوير مهاراتنا ومعرفتنا لتقديم أفضل الحلول والاستشارات لعملائنا.
                    بالإضافة إلى ذلك، نمتلك مهارات تقنية متنوعة ولدينا القدرة على التدريب والتصميم وتطوير استراتيجيات فعالة 
                    لتحقيق أهداف عملائنا بنجاح.
                  </p>
                </CardContent>
              </Card>
            </section>
            
            {/* Why Choose Us Section */}
            <section>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h2 className="text-2xl font-heading font-bold">لماذا تختار Analyzeforce؟</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-card/50 hover:bg-card transition-colors">
                  <CardHeader>
                    <CardTitle className="text-lg font-heading flex items-center gap-2">
                      <Users className="h-5 w-5 text-primary" /> محترفون ذوو خبرة
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">نقدم خدمات عالية الجودة من خلال مستشارين تقنيين ذوي مهارات عالية.</p>
                  </CardContent>
                </Card>
                
                <Card className="bg-card/50 hover:bg-card transition-colors">
                  <CardHeader>
                    <CardTitle className="text-lg font-heading flex items-center gap-2">
                      <LineChart className="h-5 w-5 text-primary" /> عقلانية التكلفة
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">نقدم حلولاً فعالة من حيث التكلفة دون المساومة على الجودة.</p>
                  </CardContent>
                </Card>
                
                <Card className="bg-card/50 hover:bg-card transition-colors">
                  <CardHeader>
                    <CardTitle className="text-lg font-heading flex items-center gap-2">
                      <Code2 className="h-5 w-5 text-primary" /> حلول مستهدفة
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">نصمم حلولاً مخصصة تلبي احتياجاتك الخاصة بدقة.</p>
                  </CardContent>
                </Card>

                <Card className="bg-card/50 hover:bg-card transition-colors">
                  <CardHeader>
                    <CardTitle className="text-lg font-heading flex items-center gap-2">
                      <Award className="h-5 w-5 text-primary" /> الالتزام بالمواعيد
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">نلتزم بتسليم المشاريع في الوقت المحدد لضمان سير عملك بسلاسة.</p>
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
