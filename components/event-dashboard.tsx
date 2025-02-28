import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function EventDashboard() {
  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold">Event Dashboard</h2>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Project Submission</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4">Submit your project before the deadline!</p>
            <Button>Submit Project</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Team Formation</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4">Find teammates or create a team.</p>
            <Button variant="outline">Manage Team</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Resources</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4">Access helpful resources and documentation.</p>
            <Button variant="outline">View Resources</Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upcoming Sessions</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            <li>Workshop: Introduction to Ethereum - 2:00 PM</li>
            <li>Mentor Office Hours - 4:00 PM</li>
            <li>Sponsor Presentation: Building on Layer 2 - 6:00 PM</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}

