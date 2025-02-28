import { Skeleton } from "@/components/ui/skeleton"
import { Card, CardContent } from "@/components/ui/card"

export function EventInfoSkeleton() {
  return (
    <Card className="w-full max-w-2xl bg-white/80 backdrop-blur-md">
      <CardContent className="flex flex-col items-center text-center p-8 space-y-6">
        <Skeleton className="w-24 h-24 rounded-full" />
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-6 w-1/2" />
        <Skeleton className="h-6 w-1/3" />
        <Skeleton className="h-10 w-40" />
        <div className="flex items-center gap-2 w-full justify-center">
          <Skeleton className="h-4 w-1/4" />
          <Skeleton className="h-4 w-1/4" />
        </div>
        <Skeleton className="h-16 w-full" />
      </CardContent>
    </Card>
  )
}

