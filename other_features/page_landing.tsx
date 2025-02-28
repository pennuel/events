import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const FEATURED_EVENTS = [
  {
    id: 1,
    title: "AI Global Summit",
    type: "CONFERENCE",
    startDate: "2025-01-31",
    endDate: "2025-02-14",
    logo: "https://example.com/ai-global-summit-logo.png",
  },
  {
    id: 2,
    title: "Machine Learning Hackathon",
    type: "HACKATHON",
    startDate: "2025-02-25",
    logo: "/placeholder.svg",
  },
  {
    id: 3,
    title: "AI Ethics Symposium",
    type: "SYMPOSIUM",
    startDate: "2025-03-15",
    endDate: "2025-03-17",
    logo: "/placeholder.svg",
  },
]
async function getEvents() {
  const res = await fetch('api/events')
  if (!res.ok) {
    throw new Error('Failed to fetch events')
  }
  return res.json()
}

const FEATURED_EVENTS = await getEvents()


export default function LandingPage() {
  

  return (
    <div className="min-h-screen bg-gradient-to-b from-muted/50 to-background">
      <div className="container py-24 space-y-16">
        <div className="text-center space-y-4">
          <h1 className="text-6xl font-bold">Welcome to AI Global Events</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join the world's largest AI conferences, hackathons, and symposiums. Shape the future of artificial
            intelligence with us.
          </p>
          <Button size="lg" asChild>
            <Link href="/events">Explore All Events</Link>
          </Button>
        </div>

        <div className="space-y-8">
          <h2 className="text-3xl font-bold text-center">Featured Events</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FEATURED_EVENTS.map((event) => (
              <Card key={event.id} className="overflow-hidden">
                <CardContent className="p-6">
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary">
                      {event.type}
                    </span>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <img
                        src={event.logo || "/placeholder.svg"}
                        alt={`${event.title} logo`}
                        className="h-12 w-12 rounded-full"
                      />
                      <h3 className="text-xl font-semibold">{event.title}</h3>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {event.endDate ? `${event.startDate} → ${event.endDate}` : event.startDate}
                    </div>
                    <Button variant="outline" className="w-full" asChild>
                      <Link href={`/events/${event.id}`}>Learn More</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold">Why Attend AI Global Events?</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="space-y-2">
              <h3 className="text-xl font-semibold">Learn</h3>
              <p className="text-muted-foreground">Gain insights from AI experts and thought leaders</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-semibold">Build</h3>
              <p className="text-muted-foreground">
                Create innovative AI projects and push the boundaries of machine learning
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-semibold">Connect</h3>
              <p className="text-muted-foreground">
                Network with AI researchers, developers, and potential collaborators
              </p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Button size="lg" asChild>
            <Link href="/events">View All Upcoming Events</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}

