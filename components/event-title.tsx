interface EventTitleProps {
  eventTitle: string
}

export function EventTitle({ eventTitle }: EventTitleProps) {
  return (
    <div className="border-b bg-background">
      <div className="container py-4 flex items-center gap-3">
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-fOIqKA3GGmPL61WTSr4V55v4w2jXoU.png"
          alt={`${eventTitle} logo`}
          className="w-8 h-8"
        />
        <h1 className="text-2xl font-semibold">{eventTitle}</h1>
      </div>
    </div>
  )
}

