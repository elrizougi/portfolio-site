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
    <Card className="overflow-hidden border-muted bg-card/50 hover:bg-card transition-colors group">
      <div className="aspect-video w-full overflow-hidden relative">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
          {demoUrl && (
            <Button size="sm" variant="secondary" asChild>
              <a href={demoUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" /> {t('common.view')}
              </a>
            </Button>
          )}
          {repoUrl && (
            <Button size="sm" variant="secondary" asChild>
              <a href={repoUrl} target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4" /> {t('common.code')}
              </a>
            </Button>
          )}
        </div>
      </div>
      <CardHeader className="pb-2">
        <h3 className="font-heading text-xl font-bold">{title}</h3>
      </CardHeader>
      <CardContent className="pb-4">
        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
          {description}
        </p>
      </CardContent>
      <CardFooter className="flex flex-wrap gap-2 pt-0">
        {tags.map((tag) => (
          <Badge key={tag} variant="secondary" className="font-normal text-xs">
            {tag}
          </Badge>
        ))}
      </CardFooter>
    </Card>
  );
}
