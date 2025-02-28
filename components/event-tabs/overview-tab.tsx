import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import type { EventInfo } from "@/types/event"
import type React from "react"
import { cn } from "@/lib/utils"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { eventStorage } from "@/utils/eventStorage"
import { userEvent } from "@/types/user"

interface OverviewTabProps {
  eventData: EventInfo | null
  userData: userEvent | null
}

export function OverviewTab({ eventData, userData }: OverviewTabProps) {

  const {eventId} = useParams()
  const jwtUser = eventStorage.getUserDetails()
  // const {userEvent, fetchUserEvents} = useUserEvent()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const renderSection = (id: string, title: string, content: React.ReactNode) => (
    <section id={id} className="pt-24 -mt-16">
      <h2 className="text-3xl font-bold mb-8">{title}</h2>
      {content}
    </section>
  )


  const registerUser = async () => {
    // if (!userEvent) {
    //   fetchUserEvents()
    // }

    setLoading(true)
    setError(null)
    try {

      const response = await fetch(`/api/user/events/${jwtUser?.id}/${eventId}`, {
        method: "POST",
      })
      if (!response.ok) {
        throw new Error("Failed to register user for event")
      }
      // await fetchUserEvents()
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred")
    } finally {
      setLoading(false)
    }
  }

  // for now add the user to the event
  const handleOnClick = () => { 
    if (eventData && eventData.open) {
      // Logic to register the user for the event
      
      registerUser()
      console.log(`User registered for the event: ${eventData.title}`);
    } else {
      console.log("Event is closed for registration.");
    }
  }

  const renderEventInfo = () => (
    <Card className="w-full max-w-2xl bg-white/80 backdrop-blur-md">
      <CardContent className="flex flex-col items-center text-center p-4 sm:p-8 space-y-4 sm:space-y-6">
        {eventData ? (
          <>
            <img
              src="/THiNK_Logo_Updated-02(icon).png"
              alt={eventData.title}
              className="w-16 h-16 sm:w-24 sm:h-24"
            />
            <h1 className="text-2xl sm:text-4xl font-bold">{eventData.title}</h1>
            <p className="text-lg sm:text-xl">
              {eventData.start} – {eventData.end}
            </p>
            <p className="text-base sm:text-lg text-muted-foreground">{eventData.type}</p>
            <Button
              className={cn(
                "px-4 sm:px-8 py-2 sm:py-3 text-sm sm:text-base rounded-full",
                eventData.open
                  ? "bg-[#ff4400] hover:bg-[#ff4400]/90 text-white"
                  : "bg-gray-500 hover:bg-gray-500/90 text-white",
              )}
              onClick={handleOnClick}
            >

              {eventData.open ? (userData?.isRegistered ? "You are registered" : "Applications Open") : "Applications Closed"}

            </Button>
            <div className="flex items-center gap-2 text-xs sm:text-sm">
              {/* <span>Interested in partnering?</span>
              <Button variant="link" className="p-0 h-auto font-normal">
                Reach out to us <ArrowRight className="ml-1 h-3 w-3 sm:h-4 sm:w-4" />
              </Button> */}
            </div>
            <p className="text-base sm:text-lg max-w-lg">{eventData.topic}</p>
          </>
        ) : (
          <>
            <Skeleton className="w-16 h-16 sm:w-24 sm:h-24 rounded-full" />
            <Skeleton className="h-8 sm:h-10 w-3/4" />
            <Skeleton className="h-5 sm:h-6 w-1/2" />
            <Skeleton className="h-5 sm:h-6 w-1/3" />
            <Skeleton className="h-8 sm:h-10 w-40 rounded-full" />
            <div className="flex items-center gap-2 w-full justify-center">
              <Skeleton className="h-4 w-1/4" />
              <Skeleton className="h-4 w-1/4" />
            </div>
            <Skeleton className="h-16 w-full" />
          </>
        )}
      </CardContent>
    </Card>
  )

  // const renderSchedule = () => (
  //   <div className="space-y-4">
  //     {(eventData?.schedule || Array(3).fill(null)).map((entry, index) => (
  //       <div key={entry?.id || index} className="flex justify-between items-center py-2 border-b">
  //         {entry ? (
  //           <>
  //             <div>
  //               <h4 className="font-semibold">{entry.title}</h4>
  //               <p className="text-sm text-muted-foreground">{entry.presenters.map((p) => p.name).join(", ")}</p>
  //             </div>
  //             <div className="text-right">
  //               <p>{new Date(entry.startTime).toLocaleString()}</p>
  //               <p className="text-sm text-muted-foreground">{entry.duration} mins</p>
  //             </div>
  //           </>
  //         ) : (
  //           <>
  //             <div>
  //               <Skeleton className="h-5 w-40 mb-1" />
  //               <Skeleton className="h-4 w-32" />
  //             </div>
  //             <div className="text-right">
  //               <Skeleton className="h-5 w-32 mb-1" />
  //               <Skeleton className="h-4 w-24" />
  //             </div>
  //           </>
  //         )}
  //       </div>
  //     ))}
  //   </div>
  // )

  // const renderPartners = () => (
  //   <div className="grid gap-6 md:grid-cols-3">
  //     {(eventData?.partners || Array(3).fill(null)).map((partner, index) => (
  //       <Card key={partner?.id || index} className="p-4">
  //         {partner ? (
  //           <>
  //             <img
  //               src={partner.logo || "/placeholder.svg"}
  //               alt={partner.name}
  //               className="w-full h-32 object-contain mb-4"
  //             />
  //             <h3 className="font-semibold">{partner.name}</h3>
  //             <p className="text-sm text-muted-foreground">{partner.description}</p>
  //           </>
  //         ) : (
  //           <>
  //             <Skeleton className="w-full h-32 mb-4" />
  //             <Skeleton className="h-6 w-3/4 mb-2" />
  //             <Skeleton className="h-4 w-full" />
  //           </>
  //         )}
  //       </Card>
  //     ))}
  //   </div>
  // )

  // const renderSpeakers = () => (
  //   <div className="grid gap-6 md:grid-cols-3">
  //     {(eventData?.speakers || Array(3).fill(null)).map((speaker, index) => (
  //       <Card key={speaker?.id || index} className="p-4">
  //         <div className="flex items-center space-x-4">
  //           {speaker ? (
  //             <>
  //               <img src={speaker.avatar || "/placeholder.svg"} alt={speaker.name} className="w-12 h-12 rounded-full" />
  //               <div>
  //                 <h3 className="font-semibold">{speaker.name}</h3>
  //                 <p className="text-sm text-muted-foreground">{speaker.role}</p>
  //                 <p className="text-sm text-muted-foreground">{speaker.company}</p>
  //               </div>
  //             </>
  //           ) : (
  //             <>
  //               <Skeleton className="w-12 h-12 rounded-full" />
  //               <div className="space-y-2">
  //                 <Skeleton className="h-5 w-32" />
  //                 <Skeleton className="h-4 w-24" />
  //                 <Skeleton className="h-4 w-28" />
  //               </div>
  //             </>
  //           )}
  //         </div>
  //       </Card>
  //     ))}
  //   </div>
  // )

  // const renderPrizes = () => (
  //   <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
  //     {(eventData?.prizes || Array(3).fill(null)).map((prize, index) => (
  //       <Card key={prize?.id || index} className="p-4">
  //         {prize ? (
  //           <>
  //             <h3 className="font-semibold mb-2">{prize.title}</h3>
  //             <p className="text-2xl font-bold mb-2">{prize.value}</p>
  //             <p className="text-sm text-muted-foreground">{prize.description}</p>
  //           </>
  //         ) : (
  //           <>
  //             <Skeleton className="h-6 w-3/4 mb-2" />
  //             <Skeleton className="h-8 w-1/2 mb-2" />
  //             <Skeleton className="h-4 w-full" />
  //           </>
  //         )}
  //       </Card>
  //     ))}
  //   </div>
  // )

  return (
    <div className="space-y-16">
      <div className="relative min-h-[60vh] sm:min-h-[80vh]">
        <div className="absolute inset-0 bg-[url('https://example.com/ai-conference-background.jpg')] bg-cover bg-center">
          <div className="absolute inset-0 flex items-center justify-center p-4">{renderEventInfo()}</div>
        </div>
      </div>

      {/* {renderSection("schedule", "Event Schedule", renderSchedule())}
      {renderSection("partners", "Partners & Sponsors", renderPartners())}
      {renderSection("speakers", "Speakers & Judges", renderSpeakers())}
      {renderSection("prizes", "Prizes", renderPrizes())} */}
    </div>
  )
}

