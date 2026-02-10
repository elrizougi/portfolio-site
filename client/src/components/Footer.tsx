import { Github, Twitter, Linkedin, Mail } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-slate-700/30 py-12">
      <div className="container px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col gap-2 items-center md:items-start">
            <span className="font-heading font-bold text-xl text-white">Analyzeforce</span>
            <p className="text-sm text-slate-500 text-center md:text-right">
              © {new Date().getFullYear()} {t('footer.rights')}
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            {[Github, Twitter, Linkedin, Mail].map((Icon, i) => (
              <a key={i} href="#" className="p-2 rounded-full bg-slate-800/60 border border-slate-700/30 hover:border-indigo-500/40 hover:bg-slate-800 text-slate-400 hover:text-indigo-400 transition-all">
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
