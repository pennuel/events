import type { ScheduleData } from "@/types/schedule"

export const dummyScheduleData: ScheduleData = {
  eventDateRange: {
    start: "2025-01-31",
    end: "2025-02-14",
  },
  sections: [
    {
      title: "Pre-Event",
      dateRange: {
        start: "2025-01-30",
        end: "2025-01-31",
      },
      entries: [],
    },
    {
      title: "Week 1",
      dateRange: {
        start: "2025-01-31",
        end: "2025-02-09",
      },
      entries: [
        {
          id: "1",
          startTime: "2025-01-31T19:00:00Z",
          duration: 30,
          title: "Build your First AI Agent",
          presenters: [
            {
              name: "Bohao Tang",
              avatar:
                "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-oRd2QyIjPH3cpyLxFmqzjWNcFZBDuc.png",
              company: {
                name: "Flow Foundation",
                logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-oRd2QyIjPH3cpyLxFmqzjWNcFZBDuc.png",
              },
            },
            {
              name: "Ali Serag",
              avatar:
                "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-oRd2QyIjPH3cpyLxFmqzjWNcFZBDuc.png",
            },
          ],
          recordingUrl: "#",
        },
        {
          id: "2",
          startTime: "2025-01-31T20:00:00Z",
          duration: 30,
          title: "Building Effective AI Agents with Simple, Composable Patterns",
          presenters: [
            {
              name: "Kirill Balakhonov",
              avatar:
                "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-oRd2QyIjPH3cpyLxFmqzjWNcFZBDuc.png",
              company: {
                name: "Nethermind",
                logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-oRd2QyIjPH3cpyLxFmqzjWNcFZBDuc.png",
              },
            },
          ],
          recordingUrl: "#",
        },
      ],
    },
    {
      title: "Week 2",
      dateRange: {
        start: "2025-02-10",
        end: "2025-02-14",
      },
      entries: [],
    },
  ],
}

