"use client"

import { useState } from "react"
import Link from "next/link"
import { AlertTriangle, CheckCircle2, Circle, Lightbulb, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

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

interface MentorProps {
  name: string
  expertise: string[]
  avatar: string
  calendlyLink: string
}

function Mentor({ name, expertise, avatar, calendlyLink }: MentorProps) {
  return (
    <div className="flex items-center gap-3">
      <Avatar>
        <AvatarImage src={avatar} alt={name} />
        <AvatarFallback>{name[0]}</AvatarFallback>
      </Avatar>
      <div className="flex-grow">
        <h3 className="font-medium">{name}</h3>
        <div className="flex flex-wrap gap-1 mt-1">
          {expertise.map((skill) => (
            <Badge key={skill} variant="secondary" className="text-xs">
              {skill}
            </Badge>
          ))}
        </div>
      </div>
      <Button asChild variant="outline" size="sm">
        <a href={calendlyLink} target="_blank" rel="noopener noreferrer">
          <Calendar className="w-4 h-4 mr-2" />
          Schedule
        </a>
      </Button>
    </div>
  )
}

export function MentorsTab() {
  const [isMentor, setIsMentor] = useState(false)
  const [selectedTeam, setSelectedTeam] = useState("")

  return (
    <div className="container py-6">
      <div className="grid gap-6 lg:grid-cols-[240px_1fr_280px]">
        {/* Sidebar */}
        <div className="flex flex-col gap-1">
          <Button variant="ghost" className="justify-start" asChild>
            <Link href="#overview">Mentorship Overview</Link>
          </Button>
          <Button variant="ghost" className="justify-start" asChild>
            <Link href="#schedule">Schedule Session</Link>
          </Button>
          <Button variant="ghost" className="justify-start" asChild>
            <Link href="#resources">Mentorship Resources</Link>
          </Button>
        </div>

        {/* Main Content */}
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Lightbulb className="w-6 h-6" />
              <h1 className="text-3xl font-semibold">Mentorship</h1>
            </div>
            <p className="text-muted-foreground">
              Connect with experienced mentors to get guidance and support for your project.
            </p>
          </div>

          <Alert variant="warning" className="bg-yellow-50 border-yellow-200">
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
            <AlertDescription className="text-yellow-800">
              Mentorship sessions are limited. Book your slot early to ensure availability.
            </AlertDescription>
          </Alert>

          <Card>
            <CardHeader>
              <CardTitle>{isMentor ? "Mentor Dashboard" : "Available Mentors"}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {isMentor ? (
                <div className="space-y-4">
                  <p>As a mentor, you can choose a team to support:</p>
                  <Select value={selectedTeam} onValueChange={setSelectedTeam}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a team" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="team1">Team Alpha</SelectItem>
                      <SelectItem value="team2">Team Beta</SelectItem>
                      <SelectItem value="team3">Team Gamma</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button disabled={!selectedTeam}>Confirm Team Selection</Button>
                </div>
              ) : (
                <div className="grid gap-4">
                  <Mentor
                    name="Alice Johnson"
                    expertise={["Blockchain", "Smart Contracts"]}
                    avatar="/placeholder.svg"
                    calendlyLink="https://calendly.com/alice-johnson"
                  />
                  <Mentor
                    name="Bob Smith"
                    expertise={["Frontend", "UX Design"]}
                    avatar="/placeholder.svg"
                    calendlyLink="https://calendly.com/bob-smith"
                  />
                  <Mentor
                    name="Carol Williams"
                    expertise={["Backend", "API Development"]}
                    avatar="/placeholder.svg"
                    calendlyLink="https://calendly.com/carol-williams"
                  />
                </div>
              )}
              <Button onClick={() => setIsMentor(!isMentor)}>
                {isMentor ? "Switch to Participant View" : "I am a Mentor"}
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Schedule a Session</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Book a 30-minute session with a mentor to discuss your project, get feedback, or ask questions.
                </p>
                <Button>View All Available Slots</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Mentorship Resources</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <Button variant="outline" className="h-auto py-4 justify-start">
                  <div className="text-left">
                    <h3 className="font-medium">Mentorship Guide</h3>
                    <p className="text-sm text-muted-foreground">Tips for a successful mentorship</p>
                  </div>
                </Button>
                <Button variant="outline" className="h-auto py-4 justify-start">
                  <div className="text-left">
                    <h3 className="font-medium">FAQ</h3>
                    <p className="text-sm text-muted-foreground">Common questions about mentorship</p>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Up Next */}
        <div className="space-y-4">
          <h2 className="font-semibold">Up next</h2>
          <div className="space-y-4">
            <Task
              title="Review mentor profiles"
              description="Check out available mentors and their expertise."
              status="current"
            />
            <Task
              title="Book a mentorship session"
              description="Schedule a 30-minute session with a mentor."
              status="upcoming"
            />
            <Task
              title="Prepare questions"
              description="List your questions and topics for discussion."
              status="upcoming"
            />
            <Task
              title="Attend mentorship session"
              description="Join your scheduled mentorship call."
              status="upcoming"
            />
            <Task
              title="Follow-up actions"
              description="Implement advice and feedback from your mentor."
              status="upcoming"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

