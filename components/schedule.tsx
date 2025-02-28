"use client"

import { useState } from "react"
import { format, parseISO } from "date-fns"
import { Play } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { ScheduleData, ScheduleEntry } from "@/types/schedule"

interface ScheduleProps {
  data: ScheduleData
}

export function Schedule({ data }: ScheduleProps) {
  const [selectedDate, setSelectedDate] = useState<string>("2025-01-31")
  const [timezone, setTimezone] = useState("Africa/Nairobi")

  // Get unique dates from all entries
  const dates = Array.from(
    new Set(data.sections.flatMap((section) => section.entries).map((entry) => entry.startTime.split("T")[0])),
  ).sort()

  // Filter entries for selected date
  const entriesForDate = data.sections
    .flatMap((section) => section.entries)
    .filter((entry) => entry.startTime.startsWith(selectedDate))
    .sort((a, b) => a.startTime.localeCompare(b.startTime))

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-4xl font-bold">Schedule</h1>
          <p className="text-xl text-muted-foreground">
            {format(parseISO(data.eventDateRange.start), "MMMM d")} -{" "}
            {format(parseISO(data.eventDateRange.end), "MMMM d, yyyy")}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm">Timezone:</span>
          <Select value={timezone} onValueChange={setTimezone}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Africa/Nairobi">Africa/Nairobi</SelectItem>
              <SelectItem value="America/New_York">America/New_York</SelectItem>
              <SelectItem value="Asia/Tokyo">Asia/Tokyo</SelectItem>
              <SelectItem value="Europe/London">Europe/London</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="mb-8 space-y-4">
        {data.sections.map((section) => (
          <div key={section.title} className="rounded-lg border bg-card text-card-foreground shadow-sm">
            <div className="px-6 py-4">
              <h2 className="text-lg font-semibold">{section.title}</h2>
              <p className="text-sm text-muted-foreground">
                {format(parseISO(section.dateRange.start), "EEE, MMM d")} -{" "}
                {format(parseISO(section.dateRange.end), "EEE, MMM d")}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
        {dates.map((date) => (
          <Button
            key={date}
            variant={selectedDate === date ? "default" : "outline"}
            className="rounded-full"
            onClick={() => setSelectedDate(date)}
          >
            {format(parseISO(date), "EEE, MMM d")}
          </Button>
        ))}
      </div>

      <div className="space-y-4">
        {entriesForDate.map((entry) => (
          <ScheduleEntryCard key={entry.id} entry={entry} />
        ))}
      </div>
    </div>
  )
}

function ScheduleEntryCard({ entry }: { entry: ScheduleEntry }) {
  return (
    <div className="flex gap-4 rounded-lg border p-6">
      <div className="flex w-32 flex-col">
        <span className="text-lg font-semibold">{format(parseISO(entry.startTime), "h:mmaaa")}</span>
        <span className="text-sm text-muted-foreground">{entry.duration} mins</span>
      </div>
      <div className="flex flex-1 flex-col gap-4">
        <h3 className="text-xl font-semibold">{entry.title}</h3>
        <div className="flex flex-wrap items-center gap-4">
          {entry.presenters.map((presenter) => (
            <div key={presenter.name} className="flex items-center gap-2">
              {presenter.company && (
                <Avatar className="h-6 w-6">
                  <AvatarImage src={presenter.company.logo} alt={presenter.company.name} />
                  <AvatarFallback>{presenter.company.name[0]}</AvatarFallback>
                </Avatar>
              )}
              <Avatar className="h-6 w-6">
                <AvatarImage src={presenter.avatar} alt={presenter.name} />
                <AvatarFallback>{presenter.name[0]}</AvatarFallback>
              </Avatar>
              <span className="text-sm">{presenter.name}</span>
            </div>
          ))}
        </div>
      </div>
      {entry.recordingUrl && (
        <Button size="icon" variant="ghost" className="h-8 w-8" asChild>
          <a href={entry.recordingUrl} target="_blank" rel="noopener noreferrer">
            <Play className="h-4 w-4" />
            <span className="sr-only">Watch recording</span>
          </a>
        </Button>
      )}
    </div>
  )
}

