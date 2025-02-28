import Link from "next/link"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface ProjectProps {
  id: string
  title: string
  description: string
  image: string
  event: string
}

export function ProjectCard({ id, title, description, image, event }: ProjectProps) {
  return (
    <Card className="overflow-hidden">
      <Link href={`/showcase/${id}`}>
        <div className="aspect-video overflow-hidden">
          <img
            src={image || "/placeholder.svg"}
            alt={title}
            className="w-full h-full object-cover transition-transform hover:scale-105"
          />
        </div>
        <CardContent className="p-4">
          <h3 className="text-lg font-semibold mb-2">{title}</h3>
          <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>
        </CardContent>
        <CardFooter className="px-4 py-3 border-t">
          <Badge variant="secondary" className="text-xs font-normal">
            {event}
          </Badge>
        </CardFooter>
      </Link>
    </Card>
  )
}

