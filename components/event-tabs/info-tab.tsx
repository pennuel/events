"use client"

import Link from "next/link"
import { AlertTriangle, CheckCircle2, Circle, Info, FileText, Download, Book, Video, Code, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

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

export function InfoTab() {
  return (
    <div className="container py-6">
      <div className="grid gap-6 lg:grid-cols-[240px_1fr_280px]">
        {/* Sidebar */}
        <div className="flex flex-col gap-1">
          <Button variant="ghost" className="justify-start" asChild>
            <Link href="#overview">Event Overview</Link>
          </Button>
          <Button variant="ghost" className="justify-start" asChild>
            <Link href="#faq">FAQ</Link>
          </Button>
          <Button variant="ghost" className="justify-start" asChild>
            <Link href="#resources">Resources</Link>
          </Button>
          <Button variant="ghost" className="justify-start" asChild>
            <Link href="#contact">Contact</Link>
          </Button>
        </div>

        {/* Main Content */}
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Info className="w-6 h-6" />
              <h1 className="text-3xl font-semibold">Event Information</h1>
            </div>
            <p className="text-muted-foreground">
              Find all the essential information about the Agentic Ethereum hackathon.
            </p>
          </div>

          <Alert variant="warning" className="bg-yellow-50 border-yellow-200">
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
            <AlertDescription className="text-yellow-800">
              Make sure to review all event rules and guidelines before participating.
            </AlertDescription>
          </Alert>

          <Card>
            <CardHeader>
              <CardTitle>Event Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                Agentic Ethereum is a virtual hackathon focused on building the future of decentralized AI and
                autonomous agents on Ethereum.
              </p>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <h3 className="font-medium">Date</h3>
                  <p className="text-sm text-muted-foreground">January 31 – February 14, 2025</p>
                </div>
                <div>
                  <h3 className="font-medium">Format</h3>
                  <p className="text-sm text-muted-foreground">Virtual / Online</p>
                </div>
              </div>
              <Button>View Full Schedule</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Frequently Asked Questions</CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>What is the maximum team size?</AccordionTrigger>
                  <AccordionContent>The maximum team size for this hackathon is 4 members.</AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>Are there any prerequisites to participate?</AccordionTrigger>
                  <AccordionContent>
                    There are no strict prerequisites, but familiarity with Ethereum development is recommended.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger>How will projects be judged?</AccordionTrigger>
                  <AccordionContent>
                    Projects will be judged based on innovation, technical complexity, and potential impact.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Resources</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <Button variant="outline" className="h-auto py-4 justify-start">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    <div className="text-left">
                      <h3 className="font-medium">Event Rules</h3>
                      <p className="text-sm text-muted-foreground">Read the full rulebook</p>
                    </div>
                  </div>
                </Button>
                <Button variant="outline" className="h-auto py-4 justify-start">
                  <div className="flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    <div className="text-left">
                      <h3 className="font-medium">Starter Kits</h3>
                      <p className="text-sm text-muted-foreground">Download project templates</p>
                    </div>
                  </div>
                </Button>
                <Button variant="outline" className="h-auto py-4 justify-start">
                  <div className="flex items-center gap-2">
                    <Book className="w-4 h-4" />
                    <div className="text-left">
                      <h3 className="font-medium">Learning Resources</h3>
                      <p className="text-sm text-muted-foreground">Access tutorials and guides</p>
                    </div>
                  </div>
                </Button>
                <Button variant="outline" className="h-auto py-4 justify-start">
                  <div className="flex items-center gap-2">
                    <Video className="w-4 h-4" />
                    <div className="text-left">
                      <h3 className="font-medium">Workshop Recordings</h3>
                      <p className="text-sm text-muted-foreground">Watch past workshop sessions</p>
                    </div>
                  </div>
                </Button>
                <Button variant="outline" className="h-auto py-4 justify-start">
                  <div className="flex items-center gap-2">
                    <Code className="w-4 h-4" />
                    <div className="text-left">
                      <h3 className="font-medium">API Documentation</h3>
                      <p className="text-sm text-muted-foreground">Explore available APIs</p>
                    </div>
                  </div>
                </Button>
                <Button variant="outline" className="h-auto py-4 justify-start">
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4" />
                    <div className="text-left">
                      <h3 className="font-medium">Community Forum</h3>
                      <p className="text-sm text-muted-foreground">Engage with other participants</p>
                    </div>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Contact Us</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                If you have any questions or need assistance, don't hesitate to reach out to our team.
              </p>
              <Button>Contact Support</Button>
            </CardContent>
          </Card>
        </div>

        {/* Up Next */}
        <div className="space-y-4">
          <h2 className="font-semibold">Up next</h2>
          <div className="space-y-4">
            <Task
              title="Review event rules"
              description="Familiarize yourself with the hackathon guidelines."
              status="current"
            />
            <Task
              title="Join Discord community"
              description="Connect with other participants and organizers."
              status="upcoming"
            />
            <Task
              title="Explore starter kits"
              description="Check out provided templates and resources."
              status="upcoming"
            />
            <Task
              title="Attend orientation webinar"
              description="Join the live event orientation session."
              status="upcoming"
            />
            <Task
              title="Set up development environment"
              description="Prepare your tools for the hackathon."
              status="upcoming"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

