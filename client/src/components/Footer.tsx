import { Github, Twitter, Linkedin, Mail } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t bg-background py-12">
      <div className="container px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col gap-2 items-center md:items-start">
            <span className="font-heading font-bold text-xl">Analyzeforce</span>
            <p className="text-sm text-muted-foreground text-center md:text-right">
              © {new Date().getFullYear()} {t('footer.rights')}
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <a href="#" className="p-2 rounded-full bg-secondary/50 hover:bg-secondary hover:text-primary transition-colors">
              <Github className="h-5 w-5" />
            </a>
            <a href="#" className="p-2 rounded-full bg-secondary/50 hover:bg-secondary hover:text-primary transition-colors">
              <Twitter className="h-5 w-5" />
            </a>
            <a href="#" className="p-2 rounded-full bg-secondary/50 hover:bg-secondary hover:text-primary transition-colors">
              <Linkedin className="h-5 w-5" />
            </a>
            <a href="#" className="p-2 rounded-full bg-secondary/50 hover:bg-secondary hover:text-primary transition-colors">
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
