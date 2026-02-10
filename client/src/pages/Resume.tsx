import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Code2, LineChart, Award, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export default function Resume() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      
      <main className="py-20">
        <div className="container px-4 md:px-8 max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-heading font-bold mb-4">{t('about.title')}</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {t('about.description')}
            </p>
          </div>
          
          <div className="space-y-16">
            {/* Who We Are Section */}
            <section>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  <Users className="h-6 w-6" />
                </div>
                <h2 className="text-2xl font-heading font-bold">{t('about.who.title')}</h2>
              </div>
              
              <Card className="bg-card/50 border-none shadow-none">
                <CardContent className="px-0">
                  <p className="text-lg leading-relaxed text-muted-foreground">
                    {t('about.who.content')}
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
                <h2 className="text-2xl font-heading font-bold">{t('about.why.title')}</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-card/50 hover:bg-card transition-colors">
                  <CardHeader>
                    <CardTitle className="text-lg font-heading flex items-center gap-2">
                      <Users className="h-5 w-5 text-primary" /> {t('about.card.professionals')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{t('about.card.professionals.desc')}</p>
                  </CardContent>
                </Card>
                
                <Card className="bg-card/50 hover:bg-card transition-colors">
                  <CardHeader>
                    <CardTitle className="text-lg font-heading flex items-center gap-2">
                      <LineChart className="h-5 w-5 text-primary" /> {t('about.card.cost')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{t('about.card.cost.desc')}</p>
                  </CardContent>
                </Card>
                
                <Card className="bg-card/50 hover:bg-card transition-colors">
                  <CardHeader>
                    <CardTitle className="text-lg font-heading flex items-center gap-2">
                      <Code2 className="h-5 w-5 text-primary" /> {t('about.card.targeted')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{t('about.card.targeted.desc')}</p>
                  </CardContent>
                </Card>

                <Card className="bg-card/50 hover:bg-card transition-colors">
                  <CardHeader>
                    <CardTitle className="text-lg font-heading flex items-center gap-2">
                      <Award className="h-5 w-5 text-primary" /> {t('about.card.deadlines')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{t('about.card.deadlines.desc')}</p>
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
