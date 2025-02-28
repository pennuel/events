import { NextResponse } from "next/server"
import type { ScheduleData } from "@/types/schedule"

// This is dummy data. In a real application, you would fetch this from your database.
const dummyScheduleData: Record<string, ScheduleData> = {
  "1": {
    eventDateRange: {
      start: "2025-01-31",
      end: "2025-02-14",
    },
    sections: [
      {
        title: "Week 1",
        dateRange: {
          start: "2025-01-31",
          end: "2025-02-07",
        },
        entries: [
          {
            id: "1",
            startTime: "2025-01-31T19:00:00Z",
            duration: 30,
            title: "Opening Ceremony",
            presenters: [
              {
                name: "John Doe",
                avatar: "https://example.com/johndoe.jpg",
              },
            ],
          },
          // Add more entries as needed
        ],
      },
      // Add more sections as needed
    ],
  },
  // Add more events as needed
}

export async function GET(request: Request, { params }: { params: { id: string } }) {
  const eventId = params.id
  const scheduleData = dummyScheduleData[eventId]

  if (!scheduleData) {
    return NextResponse.json({ error: "Schedule not found" }, { status: 404 })
  }

  return NextResponse.json(scheduleData)
}

