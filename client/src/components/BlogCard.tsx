import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Clock, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n";

interface BlogPostProps {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
}

export default function BlogCard({ id, title, excerpt, date, readTime, category }: BlogPostProps) {
  const { t, isRTL } = useLanguage();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <Card className="group hover:border-primary/50 transition-colors bg-card/50">
      <CardHeader>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-primary px-2 py-1 rounded-full bg-primary/10">
            {category}
          </span>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" /> {date}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" /> {readTime}
            </span>
          </div>
        </div>
        <CardTitle className="font-heading text-xl group-hover:text-primary transition-colors">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground text-sm line-clamp-3 mb-4">
          {excerpt}
        </p>
        <Button variant="link" className="p-0 h-auto text-primary group-hover:underline gap-2">
          {t('common.readMore')} <ArrowIcon className="h-3 w-3" />
        </Button>
      </CardContent>
    </Card>
  );
}
