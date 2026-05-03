
import Image from "next/image";
import { Clock, PhilippinePeso, ArrowRight, Eye } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

interface TourCardProps {
  tour: {
    id: string;
    title?: string;
    name?: string;
    pricePerPerson: number;
    duration: string;
    imageUrl: string;
    description: string;
  };
}

export function TourCard({ tour }: TourCardProps) {
  const displayTitle = tour.title || tour.name || "Tour Experience";

  return (
    <Card className="overflow-hidden group hover:shadow-lg transition-all duration-300 border-none bg-card/50 backdrop-blur">
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={tour.imageUrl || "https://picsum.photos/seed/tour/600/400"}
          alt={displayTitle}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <Badge className="absolute top-4 left-4 bg-accent/90 text-accent-foreground hover:bg-accent border-none">
          Adventure
        </Badge>
      </div>
      <CardHeader className="pt-6 pb-2">
        <h3 className="font-headline text-lg font-bold">{displayTitle}</h3>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-muted-foreground text-xs line-clamp-2">
          {tour.description}
        </p>
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Clock className="h-4 w-4 text-primary" />
            <span>{tour.duration}</span>
          </div>
          <div className="font-semibold text-primary">
            ₱{tour.pricePerPerson} <span className="text-[10px] text-muted-foreground font-normal">/ pax</span>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Link href={`/tours/${tour.id}`} className="w-full">
          <Button variant="outline" className="w-full gap-2 border-primary/20 hover:border-primary/50 hover:bg-primary/5">
            <Eye className="h-4 w-4" />
            Details
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
