'use client'
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { use, useEffect, useState } from "react"

// This would come from your API
const DUMMY_EVENTS = [
  {
    id: "67bdc44cc36282514c2a02ce",
  
    title: "AI Global Summit",
    type: "Hackathon",
    startDate: "2025-02-10",
    endDate: "2025-02-14",
    logo: "",
  },
]

export default function EventsPage() {

  const [allEvents, setAllEvents] = useState(DUMMY_EVENTS)
  
  // useEffect (() =>{


  // },[])
  

  return (
    <div className="min-h-screen bg-gradient-to-b from-muted/50 to-background">
      <div className="container py-24 space-y-8">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-6xl font-bold mb-4">Events</h1>
            <Tabs defaultValue="all" className="w-full">
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="hackathons">Hackathons</TabsTrigger>
                <TabsTrigger value="summits">Summits</TabsTrigger>
              </TabsList>
              <TabsContent value="all" className="mt-6">
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  
                  {(allEvents ?? []).map((event) => (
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
              </TabsContent>
            </Tabs>
          </div>
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-02-03%20152653-Gwd3Yk7RK59ntH5Ng2ueJ4vk6BNvuc.png"
            alt="Decorative mountain illustration"
            className="w-64 h-64 hidden lg:block"
          />
        </div>
      </div>
    </div>
  )
}

