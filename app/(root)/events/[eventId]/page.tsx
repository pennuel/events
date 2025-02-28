"use client"

import { useState, useEffect, useRef, useCallback, useContext } from "react"
import { useParams, useSearchParams } from "next/navigation"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { EventTitle } from "@/components/event-title"
import { OverviewTab } from "@/components/event-tabs/overview-tab"
import { DashboardTab } from "@/components/event-tabs/dashboard-tab"
// import { ProjectTab } from "@/components/event-tabs/project-tab"
import { TeamTab } from "@/components/event-tabs/team-tab"
import { MentorsTab } from "@/components/event-tabs/mentors-tab"
import { InfoTab } from "@/components/event-tabs/info-tab"
import { cn } from "@/lib/utils"
import type { EventData } from "@/types/event"
import type { Team } from "@/types/team"
import { TabSelectionProvider, useTabSelection } from "@/contexts/TabSelectionContext"

import { ProtectedRoute } from "@/components/ProtectedRoute"

import { useAuth } from "@/contexts/AuthContext"
import { eventStorage } from "@/utils/eventStorage"
import { userEvent } from "@/types/user"

import { userEventHackathonStorage } from "@/utils/userHackathonStorage"
import { userEventStorage } from "@/utils/userEventStorage"
import { set } from "date-fns"
import { teamStorage } from "@/utils/teamStorage"
import { ProjectTab } from "@/components/event-tabs/project-tab"

function EventPageContent() {
  const {eventId} = useParams()

  

  const searchParams = useSearchParams()
  // const {fetchUserEvents, userEvent} = useUserEvent()

  const jwtUser = eventStorage.getUserDetails()

  const { activeTab, setActiveTab } = useTabSelection()
  const [activeSection, setActiveSection] = useState("overview")
  const [isDashboardActive, setIsDashboardActive] = useState(false)
  const [eventData, setEventData] = useState<EventData | null>(null)
  const [error, setError] = useState<string | null>(null)
  const overviewRef = useRef<HTMLDivElement>(null)
  const topRef = useRef<HTMLDivElement>(null)
  const { isAuthenticated } = useAuth()
  const [userEvent, setUserEvent] = useState<userEvent | null>(null)




  const fetchUserEvents = async () => {

    setError(null)
    try {
      // if (!isAuthenticated) {
      //   throw new Error("User is not authenticated")
      // }

      console.log("Fetching user events")
      const response = await fetch(`/api/user/events/${jwtUser?.id}/${eventId}`, {
        method: "GET",
      })
      if (!response.ok) {
        throw new Error("Failed to fetch user events")
      }

      const data = await response.json()
      console.log("user event data",data)
      userEventStorage.storeUserEvent(data)
      setUserEvent(data)

    } catch (err) {
      console.error("Error fetching user events:", err)
      setError(err instanceof Error ? err.message : "An unknown error occurred")
    } 
  }

  const fetchTeamData = async () => {
    setError(null)
    try {
      if (!userEvent?.data?.teamId) return;
      
   
      console.log("Fetching team data")
      console.log("user event data",userEvent)
    
      const response = await fetch(`/api/events/${eventId}/teams/${userEvent?.data?.teamId}`, {
        method: "GET",
      })
      if (!response.ok) {
        throw new Error("Failed to fetch team data")
      }

      const data = await response.json()

      teamStorage.saveTeamData(data)
    } catch (err) {
      console.error("Error fetching team data:", err)
      setError(err instanceof Error ? err.message : "An unknown error occurred")
    }
  }




  const fetchEventData = async () => {
    try {
      // Simulate a slower network request
      // await new Promise((resolve) => setTimeout(resolve, 3000))
      const response = await fetch(`/api/events/${eventId}`)
      if (!response.ok) {
        throw new Error("Failed to fetch event data")
      }
      const data = await response.json() as EventData
      
      if (response.status === 404) {
      setError("Event not found")
      return
      }

      if (response.ok && data) {
        setEventData(data)
      }
      console.log("its event context",data.eventInfo.title)
    } catch (err) {
      setError("Error fetching event data")
    }
  }

  useEffect(() => { 
    const tab = searchParams.get("tab")
    if (tab) {
      handleTabChange(tab)
    }
  }, [searchParams])


  //this will be called on the initiation of the page
  useEffect(() => {
    // fetchUserEvents()
    fetchEventData()
    fetchUserEvents()
    if (userEvent?.data?.teamid) { 
      fetchTeamData()
    }
  }, [eventId])

  useEffect(() => {
    const handleScroll = () => {
      if (activeTab === "overview" && overviewRef.current) {
        const sections = ["partners", "speakers", "prizes"]
        for (const section of sections) {
          const element = document.getElementById(section)
          if (element) {
            const rect = element.getBoundingClientRect()
            if (rect.top <= 100 && rect.bottom >= 100) {
              setActiveSection(section)
              break
            }
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [activeTab])

  const handleTabChange = useCallback(
    (value: string) => {
      if (["partners", "speakers", "prizes"].includes(value)) {
        setActiveTab("overview")
        setActiveSection(value)
        const element = document.getElementById(value)
        if (element) {
          const yOffset = -80 // Adjust this value to account for the sticky header
          const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset
          window.scrollTo({ top: y, behavior: "smooth" })
        }
      } else {
        setActiveTab(value)
        setActiveSection(value)
        setIsDashboardActive(["dashboard", "project", "team", "mentors", "info"].includes(value))
        if (["dashboard", "project", "team", "mentors", "info"].includes(value)) {
          topRef.current?.scrollIntoView({ behavior: "smooth" })
        } else if (value === "overview") {
          setActiveSection("overview")
          window.scrollTo({ top: 0, behavior: "smooth" })
        }
      }
    },
    [setActiveTab],
  )

  if (error) return <div>{error}</div>

  return (
    <div className="min-h-screen" ref={topRef}>
      <EventTitle eventTitle={eventData?.eventInfo?.title || "THiNK Event"} />
      <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
        <div className="sticky top-0 z-50 bg-background shadow-md">
          <div className="container mx-auto px-4">
            <TabsList className="h-16 w-full justify-start gap-4 sm:gap-8 border-b-0 overflow-x-auto flex-nowrap">
              <TabsTrigger
                value="overview"
                className={cn(
                  "px-2 sm:px-4 py-2 text-sm sm:text-base font-normal data-[state=active]:font-medium rounded-none whitespace-nowrap relative",
                  "after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary",
                  "after:transform after:scale-x-0 after:transition-transform after:duration-300",
                  "data-[state=active]:after:scale-x-100",
                  activeSection === "overview" && "font-medium after:scale-x-100",
                )}
              >
                Overview
              </TabsTrigger>
              <TabsTrigger
                value="dashboard"
                className={cn(
                  "px-2 sm:px-4 py-2 text-sm sm:text-base font-normal data-[state=active]:font-medium rounded-none whitespace-nowrap relative",
                  "after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary",
                  "after:transform after:scale-x-0 after:transition-transform after:duration-300",
                  "data-[state=active]:after:scale-x-100",
                )}
              >
                Dashboard
              </TabsTrigger>
              {/* {!isDashboardActive && (
                <>
                  <TabsTrigger
                    value="partners"
                    className={cn(
                      "px-2 sm:px-4 py-2 text-sm sm:text-base font-normal data-[state=active]:font-medium rounded-none whitespace-nowrap relative",
                      "after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary",
                      "after:transform after:scale-x-0 after:transition-transform after:duration-300",
                      "data-[state=active]:after:scale-x-100",
                      activeSection === "partners" && "font-medium after:scale-x-100",
                    )}
                  >
                    Partners
                  </TabsTrigger>
                  <TabsTrigger
                    value="speakers"
                    className={cn(
                      "px-2 sm:px-4 py-2 text-sm sm:text-base font-normal data-[state=active]:font-medium rounded-none whitespace-nowrap relative",
                      "after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary",
                      "after:transform after:scale-x-0 after:transition-transform after:duration-300",
                      "data-[state=active]:after:scale-x-100",
                      activeSection === "speakers" && "font-medium after:scale-x-100",
                    )}
                  >
                    Speakers & Judges
                  </TabsTrigger>
                  <TabsTrigger
                    value="prizes"
                    className={cn(
                      "px-2 sm:px-4 py-2 text-sm sm:text-base font-normal data-[state=active]:font-medium rounded-none whitespace-nowrap relative",
                      "after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary",
                      "after:transform after:scale-x-0 after:transition-transform after:duration-300",
                      "data-[state=active]:after:scale-x-100",
                      activeSection === "prizes" && "font-medium after:scale-x-100",
                    )}
                  >
                    Prizes
                  </TabsTrigger>
                </>
              )} */}
              {isDashboardActive && (
                <>
                  <TabsTrigger
                    value="project"
                    className={cn(
                      "px-2 sm:px-4 py-2 text-sm sm:text-base font-normal data-[state=active]:font-medium rounded-none whitespace-nowrap relative",
                      "after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary",
                      "after:transform after:scale-x-0 after:transition-transform after:duration-300",
                      "data-[state=active]:after:scale-x-100",
                    )}
                  >
                    Project
                  </TabsTrigger>
                  <TabsTrigger
                    value="team"
                    className={cn(
                      "px-2 sm:px-4 py-2 text-sm sm:text-base font-normal data-[state=active]:font-medium rounded-none whitespace-nowrap relative",
                      "after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary",
                      "after:transform after:scale-x-0 after:transition-transform after:duration-300",
                      "data-[state=active]:after:scale-x-100",
                    )}
                  >
                    Team
                  </TabsTrigger>
                  {/* <TabsTrigger
                    value="mentors"
                    className={cn(
                      "px-2 sm:px-4 py-2 text-sm sm:text-base font-normal data-[state=active]:font-medium rounded-none whitespace-nowrap relative",
                      "after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary",
                      "after:transform after:scale-x-0 after:transition-transform after:duration-300",
                      "data-[state=active]:after:scale-x-100",
                    )}
                  >
                    Mentors
                  </TabsTrigger>
                  <TabsTrigger
                    value="info"
                    className={cn(
                      "px-2 sm:px-4 py-2 text-sm sm:text-base font-normal data-[state=active]:font-medium rounded-none whitespace-nowrap relative",
                      "after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary",
                      "after:transform after:scale-x-0 after:transition-transform after:duration-300",
                      "data-[state=active]:after:scale-x-100",
                    )}
                  >
                    Info
                  </TabsTrigger> */}
                </>
              )}
            </TabsList>
          </div>
        </div>
        <div className="container mx-auto px-4 py-8">
          <div className="relative overflow-hidden">
            <TabsContent value="overview">
              <div ref={overviewRef}>
                <OverviewTab eventData={eventData?.eventInfo || null} userData={userEvent} />
              </div>
            </TabsContent>
            <TabsContent value="dashboard">
              <DashboardTab />
            </TabsContent>
            <TabsContent value="project">
              <ProjectTab />
            </TabsContent>
            <TabsContent value="team">
              <TeamTab  />
            </TabsContent>
            <TabsContent value="mentors">
              <MentorsTab />
            </TabsContent>
            <TabsContent value="info">
              <InfoTab />
            </TabsContent>
          </div>
        </div>
      </Tabs>
    </div>
  )
}

export default function EventPage() {
  return (
    <TabSelectionProvider>

        {/* <ProtectedRoute> */}
          <EventPageContent  />
        {/* </ProtectedRoute> */}

    </TabSelectionProvider>
  )
}

