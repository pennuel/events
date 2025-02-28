"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { AlertTriangle, CheckCircle2, Circle, Hand, Users, FolderGit2, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useRouter } from "next/navigation"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useTabSelection } from "@/contexts/TabSelectionContext"


import { userEvent } from "@/types/user"
import { useParams } from "next/navigation"
import { userEventHackathonStorage } from "@/utils/userHackathonStorage"
import { eventStorage } from "@/utils/eventStorage"
import { teamStorage } from "@/utils/teamStorage"
import { projectStorage } from "@/utils/projectStorage"
import { Project, Team } from "@/types/team"
import { userEventStorage } from "@/utils/userEventStorage"
import { useAuth } from "@/contexts/AuthContext"
import { Skeleton } from "../ui/skeleton"


interface TaskProps {
  title: string
  description: string
  status: "completed" | "current" | "upcoming"
}

function Task({ title, description, status }: TaskProps) {
  return (
    <div className="flex items-start gap-3">
      {status === "completed" ? (
        <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
      ) : status === "current" ? (
        <Circle className="w-5 h-5 text-yellow-500 mt-0.5 flex-shrink-0 fill-yellow-500" />
      ) : (
        <Circle className="w-5 h-5 text-muted-foreground mt-0.5 flex-shrink-0" />
      )}
      <div>
        <h3 className="font-medium">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  )
}


export function DashboardTab() {
  
  const {eventId} = useParams()

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [discordConsent, setDiscordConsent] = useState(false)
  const router = useRouter()
  const { activeTab, setActiveTab } = useTabSelection()

  const [team, setTeam] = useState<Team | null>(null)
  const [project, setProject] = useState<Project | null>(null)

  const jwtUser = eventStorage.getUserDetails()
  const userData = userEventHackathonStorage.getUserHackathonEventData()

  const { isAuthenticated } = useAuth()

// Initiate the dashboard
  useEffect(() => {
    if (!userData?.data[0]?.teamId) return
    fetchTeamData(userData?.data[0]?.teamId)
    fetchProject()
    fetchUserEvents()
  }, [userData?.data[0]?.teamId])



  const fetchUserEvents = async () => {
    setError(null)
    try {
      if (!isAuthenticated) {
        throw new Error("User is not authenticated")
      }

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

    } catch (err) {
      console.error("Error fetching user events:", err)
      setError(err instanceof Error ? err.message : "An unknown error occurred")
    } 
  }


  const fetchProject = async () => {
    if (!userData?.data[0]?.teamId) { // Check if both event and team ID exist
        setProject(null)
        return
    }

    setLoading(true)
    setError(null)
    try {
        console.log("Event_id fetch project", eventId)
        
        const response = await fetch(`/api/events/${eventId}/teams/${userData?.data[0].teamId}/project`)
        if (!response.ok) {
            throw new Error("Failed to fetch project data")
        }
        const data = await response.json()

        console.log("Project data", data)


        projectStorage.saveProjectData(data)
        setProject(data)
        
        // Update local state with project data
    } catch (err) {
        setError(err instanceof Error ? err.message : "An unknown error occurred")
    } finally {
        setLoading(false)
    }
}


const fetchTeamData = async (teamId: string) => {
  console.log("fetch team data")
  console.log(teamId)
  setError(null)
  try {
    if (!teamId) return;
    
    console.log("Fetching team data")
  
    const response = await fetch(`/api/events/${eventId}/teams/${teamId}`, {
      method: "GET",
    })
    if (!response.ok) {
      throw new Error("Failed to fetch team data")
    }

    const data = await response.json()

    console.log("team data", data)
    teamStorage.saveTeamData(data)
    setTeam(data)

    console.log("Team data fetched successfully:", team)
    // setTeam(updatedTeam ? updatedTeam : null)
  } catch (err) {
    console.error("Error fetching team data:", err)
    setError(err instanceof Error ? err.message : "An unknown error occurred")
  }
}

  const navigateToTab = (tab: string) => {
    setActiveTab(tab)
  }

  const renderCardSkeleton = () => (
    <Card>
      <CardHeader>
        <Skeleton className="h-6 w-32" />
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-9 w-28" />
        </div>
      </CardContent>
    </Card>
  )

  // if (loading) return <div>Loading...</div>
  // if (error) return <div>Error: {error}</div>

  return (
    <div className="container py-6">
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* Main Content */}
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Hand className="w-6 h-6" />
              {loading ? <Skeleton className="h-9 w-48" /> : <h1 className="text-3xl font-semibold">Welcome back</h1>}
            </div>
            {loading ? (
              <Skeleton className="h-4 w-full max-w-2xl" />
            ) : (
            <p className="text-muted-foreground">
              The hacker dashboard is your digital hub for this event. Read announcements, submit projects, create
              teams, and find any other info you need.
            </p>
            )}
            
          </div>

          {/* <Alert variant="warning" className="bg-yellow-50 border-yellow-200">
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
            <AlertDescription className="text-yellow-800">
              All applications for this event are now closed. Please check out our future events at{" "}
              <Link href="https://ethglobal.com/events" className="underline">
                ethglobal.com/events
              </Link>
            </AlertDescription>
          </Alert> */}

          <Tabs value={activeTab} onValueChange={navigateToTab} className="w-full">
            <TabsList className="w-full justify-start">
              <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
              <TabsTrigger value="project">Project</TabsTrigger>
              <TabsTrigger value="team">Team</TabsTrigger>
              <TabsTrigger value="mentors">Mentors</TabsTrigger>
              <TabsTrigger value="info">Info</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="grid gap-6 md:grid-cols-3">
          {loading ? (
              <>
                {renderCardSkeleton()}
                {renderCardSkeleton()}
                {renderCardSkeleton()}
              </>
            ) : (
            <>
                        <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Team Status
                </CardTitle>
              </CardHeader>
              <CardContent>

                {/* Handles the team logic, I need to add this to team */}

                {team ? (
                  <div className="space-y-2">
                    <p>Current Team:</p> 
                      <p>{team.teamName}</p>
                    <Button onClick={() => navigateToTab("team")}>Manage Team</Button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <p>You are not currently in a team</p>
                    <Button onClick={() => navigateToTab("team")}>Create or Join Team</Button>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FolderGit2 className="w-5 h-5" />
                  Project Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                {project && project?.projectName ? (
                  <div className="space-y-2">
                    <p>Current Project: </p>
                     <p> {project?.projectName}</p>
                    <Button onClick={() => navigateToTab("project")}>Manage Project</Button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <p>You haven't created a project yet</p>
                    <Button onClick={() => navigateToTab("project")}>Create Project</Button>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Send className="w-5 h-5" />
                  Submission Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                {project && project.submittedStatus ? (
                  <div className="space-y-2">
                    <p>Your project has been submitted</p>
                    <Button onClick={() => navigateToTab("project")}>View Submission</Button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <p>You haven't submitted your project yet</p>
                    <Button onClick={() => navigateToTab("project")}>Submit Project</Button>
                  </div>
                )}
              </CardContent>
            </Card>
            </>
)}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Discord Consent</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-2">
                <Checkbox
                  id="discord"
                  checked={discordConsent}
                  onCheckedChange={(checked) => setDiscordConsent(checked as boolean)}
                />
                <label htmlFor="discord" className="text-sm leading-none">
                  I agree to my Discord username being shared with other hackers to contact me for team formation
                </label>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Up Next */}
        <div className="space-y-4">
          <h2 className="font-semibold">Up Next</h2>
          <div className="space-y-4">
            <Task
              title="Create a project"
              description="Give it a name, a category, and an emoji."
              status={project ? "completed" : "current"}
            />
            <Task
              title="Join or create a team"
              description="Find teammates or start your own team."
              status={team ? "completed" : project ? "current" : "upcoming"}
            />
            <Task
              title="Submit your project"
              description="Fill in and submit everything that is required."
              status={project && project.submittedStatus ? "completed" : team && project ? "current" : "upcoming"}
            />
            {/* <Task
              title="Book a slot for judging"
              description="Reserve a time for you or your team."
              status="upcoming"
            /> */}
          </div>
        </div>
      </div>
    </div>
  )
}

