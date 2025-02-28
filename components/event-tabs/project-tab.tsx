"use client"

import { useEffect, useState } from "react"
import { AlertTriangle, CheckCircle2, Circle, FolderGit2, FileText, Code, Video, Edit } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Skeleton } from "@/components/ui/skeleton"
import Link from "next/link"

import { useParams } from "next/navigation"

import { Project } from "@/types/team"
import { userEvent } from "@/types/user"
import { eventStorage } from "@/utils/eventStorage"
import { userEventHackathonStorage } from "@/utils/userHackathonStorage"
import { projectStorage } from "@/utils/projectStorage"
import { set } from "date-fns"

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

//Handles working with the project 
export function ProjectTab() {

  //fetch the event id from the URL
  const {eventId} = useParams()

  // initialize the changin go fo the project
  const [isEditingProject, setIsEditingProject] = useState(false)
  const [isEditingSubmission, setIsEditingSubmission] = useState(false)

// setup the project storage data
  const [project, setProject] = useState<Project | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  const jwtUser = eventStorage.getUserDetails()
  const userData = userEventHackathonStorage.getUserHackathonEventData()
  
  // The project data collected

    const [projectName, setProjectName] = useState<string>("")
    const [description, setDescription] = useState<string>("")
    const [justification, setJustification] = useState<string>("")
    const [imageUrl, setImageUrl] = useState<string>("")
    const [githubRepo, setGithubRepo] = useState<string>("")
    const [youtubeLink, setYoutubeLink] = useState<string>("")



    // fetch the team project
  // fetch the team project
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


        projectStorage.saveProjectData(data)
        setProject(data)
        
        // Update local state with project data
        if (data) {
            setProjectName(data.projectName || "")
            setDescription(data.description || "")
            setJustification(data.justification || "")
            setImageUrl(data.imageUrl || "")
            setGithubRepo(data.githubRepo || "")
            setYoutubeLink(data.youtubeLink || "")
        }
    } catch (err) {
        setError(err instanceof Error ? err.message : "An unknown error occurred")
    } finally {
        setLoading(false)
    }
}


    // This will add the project to the event
    const createProject = async (newProject: Partial<Project>) => {
        if (!userData?.data[0]?.teamId) return // Check if team ID exists
        setLoading(true)
        setError(null)
        try {
            const response = await fetch(`/api/events/${eventId}/teams/${userData?.data[0].teamId}/project`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(newProject),
            })
            
            if (!response.ok) {
                throw new Error("Failed to create project")
            }
            const createdProject = await response.json()
            fetchProject()
        } catch (err) {
            setError(err instanceof Error ? err.message : "An unknown error occurred")
        } finally {
            setLoading(false)
        }
    }

    // Update the project data
    const updateProject = async (updatedProject: Partial<Project>) => {
        if (!userData?.data[0]?.teamId) return
        setLoading(true)
        setError(null)
        try {
            const response = await fetch(`/api/events/${eventId}/teams/${userData?.data[0].teamId}/project`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(updatedProject),
            })
            
            if (!response.ok) {
                throw new Error("Failed to update project data")
            }
            const updatedData = await response.json()
            fetchProject()


        } catch (err) {
            setError(err instanceof Error ? err.message : "An unknown error occurred")
        } finally {
            setLoading(false)
        }
    }

    // Handle the creation of the project
    const handleProjectCreation = async (e: React.FormEvent) => {
        e.preventDefault()
        
        const projectData = {
            projectName,
            description,
            justification,
            imageUrl,
            createdStatus: true
        }
        
        if (isEditingProject && project) {
            await updateProject({ ...project, ...projectData })
        } else {
            await createProject(projectData)
        }
        
        setIsEditingProject(false)
    }

    // Handle the submission of the project
    const handleProjectSubmission = async (e: React.FormEvent) => {
        e.preventDefault()
        
        if (project) {
            await updateProject({
                ...project,
                githubRepo,
                youtubeLink,
                submittedStatus: true,
                submittedAt: new Date()
            })
        }
        setIsEditingSubmission(false)
    }

    useEffect(() => {
        if(userData?.data[0]?.teamId) {
            fetchProject()
            .then(() => {
                if (project) {
                    setProjectName(project.projectName || "")
                    setDescription(project.description || "")
                    setJustification(project.justification || "")
                    setImageUrl(project.imageUrl || "")
                    setGithubRepo(project.githubRepo || "")
                    setYoutubeLink(project.youtubeLink || "")
                }
            })
        }
    }, [userData?.data[0]?.teamId, eventId])

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    )
  }

  return (
    <div className="container py-6">
      <div className="grid gap-6 lg:grid-cols-[200px_1fr_280px]">
        {/* Sidebar */}
        
        <div className="flex flex-col gap-1">
           <Button 
            variant="ghost" 
            className="justify-start"
            onClick={() => {
              const detailsTab = document.querySelector('[data-value="details"]') as HTMLElement;
              if (detailsTab) detailsTab.click();
            }}
          >
            Project Details
          </Button>
        {/* <Button 
            variant="ghost" 
            className="justify-start"
            onClick={() => {
              const submissionsTab = document.querySelector('[data-value="submissions"]') as HTMLElement;
              if (submissionsTab) submissionsTab.click();
            }}
          >
            Submissions
          </Button>
          <Button 
            variant="ghost" 
            className="justify-start"
            onClick={() => {
              const resourcesTab = document.querySelector('[data-value="resources"]') as HTMLElement;
              if (resourcesTab) resourcesTab.click();
            }}
          >
            Resources
          </Button> */}
        </div>

        {/* Main Content */}
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <FolderGit2 className="w-6 h-6" />
              <h1 className="text-3xl font-semibold">Project Submission</h1>
            </div>
            <p className="text-muted-foreground">
              Create and submit your project for the hackathon. Make sure to follow all requirements and guidelines.
            </p>
          </div>

          {/* <Alert variant="warning" className="bg-yellow-50 border-yellow-200">
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
            <AlertDescription className="text-yellow-800">
              Project submissions are due by February 14, 2025 at 11:59 PM UTC
            </AlertDescription>
          </Alert> */}

          <Tabs defaultValue="details" className="space-y-4">
            <TabsList className="w-full justify-start overflow-x-auto flex-nowrap">
              <TabsTrigger value="details">Project Details</TabsTrigger>
              <TabsTrigger value="submissions">Submissions</TabsTrigger>
              <TabsTrigger value="resources">Resources</TabsTrigger>
            </TabsList>

            <TabsContent value="details">
              <Card>
                <CardHeader>
                  <CardTitle>{project?.createdStatus ? "Project Details" : "Create Your Project"}</CardTitle>
                </CardHeader>
                <CardContent>
                  {loading ? (
                    <div className="space-y-4">
                      <Skeleton className="h-10 w-full" />
                      <Skeleton className="h-20 w-full" />
                      <Skeleton className="h-20 w-full" />
                      <Skeleton className="h-10 w-full" />
                      <Skeleton className="h-10 w-40" />
                    </div>
                  ): !userData?.data[0]?.teamId ? (
                    <Alert>
                      <AlertDescription>Create or Join a team to create a project</AlertDescription>
                    </Alert>) : !project?.createdStatus || isEditingProject ? (
                    <form onSubmit={handleProjectCreation} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="projectName">AI Project Name</Label>
                        <Input
                          id="projectName"
                          value={projectName}
                          onChange={(e) => {setProjectName(e.target.value)}}
                          placeholder="Enter your AI project name"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="description">Project Description</Label>
                        <Textarea
                          id="description"
                          value={description}
                          onChange={(e) => {setDescription(e.target.value)}}
                          placeholder="Describe your AI project and its goals"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="justification">Project Justification</Label>
                        <Textarea
                          id="justification"
                          value={justification }
                          onChange={(e) => {setJustification(e.target.value)}}
                          placeholder="Explain the purpose and potential impact of your AI project"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="imageUrl">Project Image URL</Label>
                        <Input
                          id="imageUrl"
                          value={imageUrl}
                          onChange={(e) => {setImageUrl(e.target.value)}}
                          type="url"
                          placeholder="Enter the URL of your project image"
                        />
                      </div>
                      <Button type="submit">{isEditingProject ? "Update Project" : "Create Project"}</Button>
                    </form>
                  ) : (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <h3 className="font-medium">Project Name</h3>
                        <p>{project.projectName}</p>
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-medium">Project Description</h3>
                        <p>{project.description}</p>
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-medium">Project Justification</h3>
                        <p>{project.justification}</p>
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-medium">Project Image</h3>
                        <img src={project.imageUrl || "/placeholder.svg"} alt="Project" className="max-w-full h-auto" />
                      </div>
                      <Button onClick={() => setIsEditingProject(true)}>
                        <Edit className="w-4 h-4 mr-2" />
                        Edit Project
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="submissions">
              <Card>
                <CardHeader>
                  <CardTitle>Project Submissions</CardTitle>
                </CardHeader>
                <CardContent>
                  {loading ? (
                    <div className="space-y-4">
                      <Skeleton className="h-10 w-full" />
                      <Skeleton className="h-10 w-full" />
                      <Skeleton className="h-10 w-40" />
                    </div>
                  ) : !project?.createdStatus ? (
                    <Alert>
                      <AlertDescription>You need to create a project before you can submit it.</AlertDescription>
                    </Alert>
                  ) : !project.submittedStatus || isEditingSubmission ? (
                    <form onSubmit={handleProjectSubmission} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="githubRepo">GitHub Repository Link</Label>
                        <Input
                          id="githubRepo"
                          value={githubRepo }
                          onChange={(e) => {setGithubRepo(e.target.value)}}
                          type="url"
                          placeholder="https://github.com/yourusername/your-repo"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="youtubeLink">YouTube Video Link</Label>
                        <Input
                          id="youtubeLink"
                          value={youtubeLink }
                          onChange={(e) => {setYoutubeLink(e.target.value)}}
                          type="url"
                          placeholder="https://www.youtube.com/watch?v=your-video-id"
                          required
                        />
                      </div>
                      <Button type="submit">{isEditingSubmission ? "Update Submission" : "Submit Project"}</Button>
                    </form>
                  ) : (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <h3 className="font-medium">GitHub Repository</h3>
                        <a
                          href={project.githubRepo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-500 hover:underline"
                        >
                          {project.githubRepo}
                        </a>
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-medium">YouTube Video</h3>
                        <a
                          href={project.youtubeLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-500 hover:underline"
                        >
                          {project.youtubeLink}
                        </a>
                      </div>
                      <Button onClick={() => setIsEditingSubmission(true)}>
                        <Edit className="w-4 h-4 mr-2" />
                        Edit Submission
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="resources">
              <Card>
                <CardHeader>
                  <CardTitle>Project Resources</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2">
                    <Button variant="outline" className="h-auto py-4 justify-start">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4" />
                        <div className="text-left">
                          <h3 className="font-medium">AI Project Guidelines</h3>
                          <p className="text-sm text-muted-foreground">View submission guidelines for AI projects</p>
                        </div>
                      </div>
                    </Button>
                    <Button variant="outline" className="h-auto py-4 justify-start">
                      <div className="flex items-center gap-2">
                        <Code className="w-4 h-4" />
                        <div className="text-left">
                          <h3 className="font-medium">AI Starter Templates</h3>
                          <p className="text-sm text-muted-foreground">Download AI project templates</p>
                        </div>
                      </div>
                    </Button>
                    <Button variant="outline" className="h-auto py-4 justify-start">
                      <div className="flex items-center gap-2">
                        <Video className="w-4 h-4" />
                        <div className="text-left">
                          <h3 className="font-medium">AI Tutorial Videos</h3>
                          <p className="text-sm text-muted-foreground">Watch AI project setup guides</p>
                        </div>
                      </div>
                    </Button>
                    <Button variant="outline" className="h-auto py-4 justify-start">
                      <div className="flex items-center gap-2">
                        <FolderGit2 className="w-4 h-4" />
                        <div className="text-left">
                          <h3 className="font-medium">Example AI Projects</h3>
                          <p className="text-sm text-muted-foreground">Explore past winning AI projects</p>
                        </div>
                      </div>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Next Steps */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Next Steps</CardTitle>
            </CardHeader>
            <CardContent>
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
                    title="Create project"
                    description="Define your project details"
                    status={project?.createdStatus ? "completed" : "current"}
                  />
                  {/* <Task
                    title="Form a team"
                    description="Find teammates or create a team"
                    status={team?.status ? "current" : "upcoming"}
                  /> */}
                  <Task
                    title="Develop your project"
                    description="Implement your project's core features"
                    status={project?.createdStatus && !project.submittedStatus ? "upcoming" : "upcoming"}
                  />
                  <Task
                    title="Submit your project"
                    description="Finalize and submit your project"
                    status={project?.submittedStatus ? "completed" : "upcoming"}
                  />
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

