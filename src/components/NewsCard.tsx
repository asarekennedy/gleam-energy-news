import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, TrendingUp } from "lucide-react";

interface NewsCardProps {
  title: string;
  description: string;
  category: string;
  image: string;
  time: string;
  trending?: boolean;
}

const NewsCard = ({ title, description, category, image, time, trending }: NewsCardProps) => {
  return (
    <Card className="overflow-hidden group hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 bg-gradient-card">
      <div className="relative overflow-hidden h-48">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {trending && (
          <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground gap-1">
            <TrendingUp className="h-3 w-3" />
            Trending
          </Badge>
        )}
      </div>
      
      <CardHeader>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="secondary">{category}</Badge>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            {time}
          </span>
        </div>
        <CardTitle className="line-clamp-2 group-hover:text-primary transition-colors">
          {title}
        </CardTitle>
      </CardHeader>
      
      <CardContent>
        <CardDescription className="line-clamp-3">{description}</CardDescription>
      </CardContent>
      
      <CardFooter>
        <button className="text-sm font-medium text-primary hover:underline">
          Read more →
        </button>
      </CardFooter>
    </Card>
  );
};

export default NewsCard;
