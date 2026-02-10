import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Users, Code2, LineChart, Award, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export default function Resume() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen font-sans">
      <Navbar />
      
      <main className="py-20">
        <div className="container px-4 md:px-8 max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-heading font-bold mb-4 text-white">{t('about.title')}</h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              {t('about.description')}
            </p>
          </div>
          
          <div className="space-y-16">
            <section>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-indigo-500/10 rounded-lg border border-indigo-500/20">
                  <Users className="h-6 w-6 text-indigo-400" />
                </div>
                <h2 className="text-2xl font-heading font-bold text-white">{t('about.who.title')}</h2>
              </div>
              
              <div className="glass-card rounded-xl p-6">
                <p className="text-lg leading-relaxed text-slate-400">
                  {t('about.who.content')}
                </p>
              </div>
            </section>
            
            <section>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-indigo-500/10 rounded-lg border border-indigo-500/20">
                  <CheckCircle2 className="h-6 w-6 text-indigo-400" />
                </div>
                <h2 className="text-2xl font-heading font-bold text-white">{t('about.why.title')}</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { icon: Users, title: t('about.card.professionals'), desc: t('about.card.professionals.desc'), color: 'text-indigo-400' },
                  { icon: LineChart, title: t('about.card.cost'), desc: t('about.card.cost.desc'), color: 'text-purple-400' },
                  { icon: Code2, title: t('about.card.targeted'), desc: t('about.card.targeted.desc'), color: 'text-pink-400' },
                  { icon: Award, title: t('about.card.deadlines'), desc: t('about.card.deadlines.desc'), color: 'text-cyan-400' },
                ].map((card, i) => (
                  <div key={i} className="glass-card rounded-xl p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <card.icon className={`h-5 w-5 ${card.color}`} />
                      <h3 className="text-lg font-heading font-bold text-white">{card.title}</h3>
                    </div>
                    <p className="text-slate-400">{card.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
