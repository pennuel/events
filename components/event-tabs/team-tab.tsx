"use client"
import { useState, useEffect, useMemo } from "react"
import Link from "next/link"
import { AlertTriangle, CheckCircle2, Circle, Users, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { useAuth } from "@/contexts/AuthContext"

import { Team } from "@/types/team"
import { TeamMember } from "@/types/team"
import { useParams } from "next/navigation"
import { eventStorage } from "@/utils/eventStorage"
import { userEvent } from "@/types/user"


import { teamStorage } from "@/utils/teamStorage"
import { userEventHackathonStorage } from "@/utils/userHackathonStorage"
import { set } from "date-fns"
import { userEventStorage } from "@/utils/userEventStorage"

interface TeamMemberProps {
  name: string
  role: string
  avatar: string
  isMentor?: boolean
}

interface AvailableTeam {
  _id: string,
  teamName: string,
  teamCode: string,
  members: TeamMember[],
  status: boolean,

}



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



function TeamMemberIcon({ name, role, avatar, isMentor = false }: TeamMemberProps) {
  return (
    <div className="flex items-center gap-3">
      <Avatar>
        <AvatarImage src={avatar} alt={name} />
        <AvatarFallback>{name[0]}</AvatarFallback>
      </Avatar>
      <div>
        <h3 className="font-medium">{name}</h3>
        <div className="flex items-center gap-2">
          <p className="text-sm text-muted-foreground">{role}</p>
          {isMentor && <Badge variant="secondary">Mentor</Badge>}
        </div>
      </div>
    </div>
  )
}

// interface TeamTabProps {
//   userData : userEvent | null

// }

export function TeamTab() {

// fetch the event id

  const {eventId} = useParams()

  const [team, setTeam] = useState<Team | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [showJoinForm, setShowJoinForm] = useState(false)
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [createdTeamName, setCreatedTeamName] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [availableTeams, setAvailableTeams] = useState<AvailableTeam[]>([])
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null)

  const { isAuthenticated } = useAuth()

  const jwtUser = eventStorage.getUserDetails()
  const userData = userEventHackathonStorage.getUserHackathonEventData()

  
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


    } catch (err) {
      console.error("Error fetching user events:", err)
      setError(err instanceof Error ? err.message : "An unknown error occurred")
    } 
  }

  // const { team, loading: teamLoading, refreshTeamData } = useTeam()
  const fetchAvailableTeams = async () => {
    try {
      console.log(userData.data[0]?.teamId)
      const response = await fetch(`/api/events/${eventId}/teams`)
      if (!response.ok) {
        throw new Error("Failed to fetch team data")
      }
      const data = await response.json() 

      console.log(data)
      setAvailableTeams(data)

      console.log("Available teams fetched successfully:", availableTeams)
    } catch (err) {
      console.log("Error fetching available teams:", err)
      return null
    } 
  }
  // fetch all the teams
  useEffect(() => {
    // Fetch available teams

    console.log(userData)
    console.log("created by",team?.createdBy)
    // console.log(teamData)
    if (!eventId) return
    if (userData?.data[0]?.teamId){
      console.log("fetching team data")
      console.log(userData.data[0].teamId)
      fetchTeamData(userData.data[0].teamId)
      fetchUserEvents()
    }else{
    
    fetchAvailableTeams()
    }

  }, [eventId,setShowJoinForm])
  // Filter and transform teams based on search query
  const filteredTeams = useMemo(() => {
    if (!availableTeams || !Array.isArray(availableTeams)) return [];
    
    return availableTeams.filter((team) => {
      if (!team?.teamName || !team?.teamCode || !searchQuery) return true;
      
      const searchLower = searchQuery.toLowerCase();
      const teamName = team.teamName.toLowerCase();
      const teamCode = team.teamCode.toLowerCase();
      
      return teamName.includes(searchLower) || teamCode.includes(searchLower);
    }).sort((a, b) => {
      if (!a?.teamName || !a?.teamCode || !b?.teamName || !b?.teamCode || !searchQuery) return 0;
      
      // This will handle the ordering of the results based on the search query
      // it will sort through the arraym where it will get the team name and team code
      // and check if the search query is in the team is same. 

      // so the closer the response to search query the higher the result,
      // then it will sort them them using the math.max function to check which one is higher.
      const searchLower = searchQuery.toLowerCase();
      const aNameMatch = a.teamName.toLowerCase().startsWith(searchLower) ? 2 
        : a.teamName.toLowerCase().includes(searchLower) ? 1 : 0;
      
        const aCodeMatch = a.teamCode.toLowerCase().startsWith(searchLower) ? 2 
        : a.teamCode.toLowerCase().includes(searchLower) ? 1 : 0;
      
      const bNameMatch = b.teamName.toLowerCase().startsWith(searchLower) ? 2 
        : b.teamName.toLowerCase().includes(searchLower) ? 1 : 0;
      
        const bCodeMatch = b.teamCode.toLowerCase().startsWith(searchLower) ? 2 
        : b.teamCode.toLowerCase().includes(searchLower) ? 1 : 0;

      return Math.max(aNameMatch, aCodeMatch) - Math.max(bNameMatch, bCodeMatch);
    });
  }, [availableTeams, searchQuery]);



  // Add member to the team in the event
  const addUserToTeam = async (teamId: string) => {
    setLoading(true)
    setError(null)
    try {
      console.log("add user to team")
      console.log(teamId)
      const response = await fetch(`/api/user/events/${jwtUser?.id}/${eventId}/team`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ teamId}),
      })
      if (!response.ok) {
        throw new Error("Failed to add user to team")
      }
      await fetchTeamData(teamId)
      console.log("User added to team")
    }
    catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred")
    }
    finally {
      setLoading(false)
    }
  }

   //this will add the teams to the event
  // must have the user id
  const createTeam = async (newTeam: Partial<Team>) => {
    setLoading(true)
    setError(null)
    try {

      const response = await fetch(`/api/events/${eventId}/teams`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newTeam),
      })
      if (!response.ok) {
        throw new Error("Failed to create team")
      }
      const createdTeam = await response.json()

      console.log("created team", createdTeam)
      // response is 
          // success, teamID

      // we add the user to the team
      const adduser = await addUserToTeam(createdTeam?.teamId)
      console.log("User added to team", adduser)
      
      const newTeamCreated:Team = {
        _id: createdTeam?.teamId,
        ...createdTeam?.teamData
      }
      // setTeam(newTeamCreated)

      await fetchTeamData(createdTeam.teamId)
      await fetchUserEvents()
      console.log("User added to team")
      // await refreshTeamData()
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred")
    } finally {
      setLoading(false)
    }
  }


  // creates the team
  const handleCreateTeam = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const newTeam = await createTeam({
        teamName: createdTeamName,
        teamCode: Math.random().toString(36).substring(7).toUpperCase(),
        members: [{ thinkId : jwtUser?.id || "", role: "owner" }],
        status: true,
        createdAt: new Date(),
        eventId: eventId as string,
        createdBy: jwtUser?.id,
      });

      setShowCreateForm(false);
    } catch (error) {
      console.error("Error creating team:", error);
      // You might want to show an error message to the user here
    }
  }




const removeTeamMember = async (userId : string)=> {
        // remove the member from the team 
        console.log("remove team member")
        console.log(userId)
        const teamResponse = await fetch(`/api/user/events/${userId}/${eventId}/team`,{
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({  userId }),
        })
        if (!teamResponse.ok) {
          throw new Error("Failed to fetch team data")
        }
}

  // remove a user from the team from the team 
  const removeMember = async () => {

    setLoading(true)
    setError(null)
    try {
      
      //remove the team member from the user data
      const remove = await removeTeamMember(jwtUser?.id || "")

    console.log("remove member", remove)

      // Then remove the team name from the user data
      const response = await fetch(`/api/events/${eventId}/teams/${team?._id}/members`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userId: jwtUser?.id }),
      })

      console.log("remove member", response)

      if (!response.ok) {
        throw new Error("Failed to remove member")
      }

      setTeam(null)
      setShowJoinForm(true)
      teamStorage.deleteTeamData()
      await fetchUserEvents()
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred")
    } finally {
      setLoading(false)
    }
  }



  // will delete the team and the remove the member from the team
  const deleteTeam = async () => { 
    if (!team?._id) return // Check if both event and team ID exist
    setLoading(true)
    setError(null)
    try {
      // remove the member from the team 
      

      await removeTeamMember(jwtUser?.id || "")

      // this is to remove the user members from the team
      for (let i = 0; i < team?.members.length; i++) {
        await removeTeamMember(team?.members[i].thinkId)
      }
      
      // Then fetch the project using the team code
      const response = await fetch(`/api/events/${eventId}/teams/${team._id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      })
      if (!response.ok) {
        throw new Error("Failed to delete team")
      }
      const updatedTeam = await response.json()
      console.log("updated team", updatedTeam)
      setTeam(null)

      teamStorage.deleteTeamData()
      await fetchUserEvents()
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred")
    } finally {
      setLoading(false)
    }
  }


  // add a member to the team
  const addMember = async () => {
    console.log("add member")
    // if (!team?._id  || !jwtUser?.id) return // Check if both event and team ID exist
    setLoading(true)
    setError(null)
    try {

      // Create a new member object
      const member: TeamMember = {
        thinkId: jwtUser?.id,
        role: "member"
      }

      console.log("member", member)


      // Then fetch the project using the team code
      const response = await fetch(`/api/events/${eventId}/teams/${selectedTeam?._id}/members`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(member),
      })

      if (response.ok) {
        if (selectedTeam?._id) {  
          const adduser = await addUserToTeam(selectedTeam._id)
          console.log("User added to team", adduser)
          await fetchTeamData(selectedTeam?._id)
          await fetchUserEvents()
          setTeam(selectedTeam)
        }
    }

      if (!response.ok) {
        console.log("Failed to add member")
        throw new Error("Failed to add member")
      }
      const updatedTeam = await response.json()


    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred")
    } finally {
      setLoading(false)
    }
  }
  // add the user to the selected team
  const handleJoinTeam = (e: React.FormEvent) => {

    e.preventDefault()
    if (selectedTeam) {
      if (jwtUser?.id) {
        addMember()
      }
    }
    setShowJoinForm(false)
  }

  

  // handles the team update as the person has left the team
  const handleLeaveTeam = async () => {
    console.log("leave team member",jwtUser?.id)
    await removeMember()
    setShowJoinForm(true)
    // await refreshTeamData()
  }

  const handleDeleteTeam = () => {
    console.log("delete team")
    deleteTeam()
    setShowCreateForm(true)
  }

  return (

    <div className="container py-6">
      <div className="grid gap-6 lg:grid-cols-[240px_1fr_280px]">
    {/* Sidebar */}
    <div className="flex flex-col gap-1">
      <Button variant="ghost" className="justify-start" asChild>
        <Link href="#">Team Overview</Link>
      </Button>
    </div>

    {/* Main Content */}
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Users className="w-6 h-6" />
          <h1 className="text-3xl font-semibold">Team Management</h1>
        </div>
        <p className="text-muted-foreground">
          Create or join a team for the hackathon. Teams can have up to 4 members and 1 mentor.
        </p>
      </div>

      {/* <Alert variant="warning">
        <AlertTriangle className="h-4 w-4 text-yellow-600" />
        <AlertDescription className="text-yellow-800">
          Team formation closes in 3 days. Make sure to finalize your team before the deadline.
        </AlertDescription>
      </Alert> */}

      <Card>
        <CardHeader>
          <CardTitle>Your Team</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {loading ? (
            <div className="space-y-4">
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
            </div>
          ) : team ? (
            <div className="space-y-4">
              <div className="grid gap-4">
                {/* {team.members.map((member, index) => (
                  <TeamMember
                    key={index}
                    name={member.email.split("@")[0]}
                    role={member.role}
                    avatar="/placeholder.svg"
                  />
                ))} */}
              </div>
              <div>
                <p>Team Name: {team.teamName}</p>
                <p>Team Code: {team.teamCode}</p>
              </div>
              <div className="flex gap-4">
                {/* <Button>Invite More Team Members</Button> */}

                <Button variant="destructive" onClick={() => {
                  { team.createdBy === jwtUser?.id ? handleDeleteTeam() : handleLeaveTeam()
                  }
                  // handleLeaveTeam()
                }}>
                  
                  { team.createdBy === jwtUser.id
                    ? "Delete Team" : "Leave Team"
                  }

                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-muted-foreground">You are not currently in a team</p>
              {showJoinForm && !userData?.data[0]?.teamId ? (
                <form onSubmit={handleJoinTeam} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="team-search">Search for a Team</Label>
                    <div className="relative">
                      <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="team-search"
                        placeholder="Enter team name or code"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-8"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    {filteredTeams.map((allTeams) => (
                        <div
                          key={allTeams._id}
                          className={`p-2 rounded cursor-pointer ${selectedTeam?._id === allTeams._id ? "bg-primary text-primary-foreground" : "hover:bg-muted"
                            }`}
                          onClick={() => {setSelectedTeam(allTeams as Team)

                            console.log(allTeams as Team)
                          }}
                        >
                          <p className="font-medium">{allTeams.teamName}</p>
                          <p className="text-sm">
                            Code: {allTeams.teamCode} | Members: {allTeams.members.length}
                          </p>
                        </div>
                      ))}
                  </div>
                  <div className="flex gap-4">
                    <Button type="submit" disabled={!selectedTeam}>
                      Join Selected Team
                    </Button>
                    <Button variant={"destructive"} onClick={() => setShowJoinForm(false)}>Cancel</Button>
                  </div>
                  {/* <Button type="submit" disabled={!selectedTeam}>
                    Join Selected Team
                      </Button> */}
                    {/* <Button type="submit" disabled={selectedTeam}>
                        Cancel
                    </Button> */}
                </form>
              ) : showCreateForm && !userData?.data[0]?.teamId ? (
                <form onSubmit={handleCreateTeam} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="team-name">Team Name</Label>
                    <Input
                      id="team-name"
                      placeholder="Enter team name"
                      value={createdTeamName}
                      onChange={(e) => setCreatedTeamName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="flex gap-4">
                  <Button type="submit">Create Team</Button>
                    <Button variant={"destructive"} onClick={() => setShowCreateForm(false)}>Cancel</Button>
                  </div>
                  {/* <Button type="submit">Create Team</Button> */}
                </form>
              ) : (
                <div className="space-y-4">
                  <Button onClick={() => setShowJoinForm(true)}>Join Existing Team</Button>
                  <Button variant="outline" onClick={() => setShowCreateForm(true)}>
                    Create New Team
                  </Button>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* <Card>
        <CardHeader>
          <CardTitle>Find Teams</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Looking for team members or want to join an existing team? Check out the team formation channel on
              Discord.
            </p>
            <Button variant="outline">Open Discord</Button>
          </div>
        </CardContent>
      </Card> */}
    </div>

      {/* Up Next */}
      <div className="space-y-4">
        <h2 className="font-semibold">Up next</h2>
        {loading ? (
          <div className="space-y-4">
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-full" />
          </div>
        ) : (

          <div className="space-y-4">
            <Task
            title="Join or create a team"
            description="Find teammates or start your own team."
            status={team ? "completed" : "current"}
          />
          {/* <Task
            title="Complete team profile"
            description="Add team description and preferences."
            status={team ? "current" : "upcoming"}
          /> */}
          {/* <Task
            title="Invite team members"
            description="Send invitations to potential team members."
            status="upcoming"
          />
          <Task
            title="Confirm team roster"
            description="Finalize your team before the deadline."
            status="upcoming"
          /> */}
          {/* <Task 
            title="Set team roles" 
            description="Assign roles and responsibilities." 
            status="upcoming"
          /> */}
          
        </div>
      )}
    </div>
    </div>
    </div>

  )
}



// {filteredTeams.map((selectedteam) => (
//   <div
//     key={team._id}
//     className={`p-2 rounded cursor-pointer ${selectedTeam?._id === team._id ? "bg-primary text-primary-foreground" : "hover:bg-muted"
//       }`}
//     onClick={() => setSelectedTeam(team)}
//   >
//     <p className="font-medium">{team.teamName}</p>
//     <p className="text-sm">
//       Code: {team.teamCode} | Members: {team.members.length}
//     </p>
//   </div>
//  ))} 

