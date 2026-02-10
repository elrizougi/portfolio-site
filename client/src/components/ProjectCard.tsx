import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

interface ProjectProps {
  title: string;
  description: string;
  image: string;
  tags: string[];
  demoUrl?: string;
  repoUrl?: string;
}

export default function ProjectCard({ title, description, image, tags, demoUrl, repoUrl }: ProjectProps) {
  const { t } = useLanguage();

  return (
    <div className="glass-card rounded-xl overflow-hidden group">
      <div className="aspect-video w-full overflow-hidden relative">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-[#0a0a1a]/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
          {demoUrl && (
            <Button size="sm" className="bg-indigo-600 hover:bg-indigo-500 text-white" asChild>
              <a href={demoUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" /> {t('common.view')}
              </a>
            </Button>
          )}
          {repoUrl && (
            <Button size="sm" className="bg-slate-700 hover:bg-slate-600 text-white" asChild>
              <a href={repoUrl} target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4" /> {t('common.code')}
              </a>
            </Button>
          )}
        </div>
      </div>
      <div className="p-5 pb-2">
        <h3 className="font-heading text-xl font-bold text-white">{title}</h3>
      </div>
      <div className="px-5 pb-4">
        <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">
          {description}
        </p>
      </div>
      <div className="px-5 pb-5 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
