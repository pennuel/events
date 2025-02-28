import type { EventOverviewData } from "@/types/event"

export const dummyEventOverviewData: EventOverviewData = {
  event: {
    title: "AI Global Summit",
    start: "2025-01-31",
    end: "2025-02-14",
    topic: "Explore the future of AI and its impact on various industries",
    open: true,
  },
  schedule: [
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
    {
      id: "2",
      startTime: "2025-01-31T20:00:00Z",
      duration: 60,
      title: "Introduction to AI and Machine Learning",
      presenters: [
        {
          name: "Jane Smith",
          avatar: "https://example.com/janesmith.jpg",
          company: {
            name: "AI Research Institute",
            logo: "https://example.com/ai-research-institute-logo.png",
          },
        },
      ],
    },
    {
      id: "3",
      startTime: "2025-02-01T15:00:00Z",
      duration: 45,
      title: "Building Ethical AI Systems",
      presenters: [
        {
          name: "Alice Johnson",
          avatar: "https://example.com/alicejohnson.jpg",
        },
      ],
      recordingUrl: "https://example.com/recordings/building-ethical-ai-systems",
    },
  ],
  partners: [
    {
      id: "1",
      name: "AI Research Institute",
      logo: "https://example.com/ai-research-institute-logo.png",
      description:
        "The AI Research Institute is a non-profit organization dedicated to advancing AI technologies and promoting responsible AI development.",
    },
    {
      id: "2",
      name: "TechInnovate",
      logo: "https://example.com/techinnovate-logo.png",
      description:
        "TechInnovate is a leading technology company that invests in and develops cutting-edge AI solutions.",
    },
    {
      id: "3",
      name: "OpenAI",
      logo: "https://example.com/openai-logo.png",
      description:
        "OpenAI is an AI research laboratory consisting of the for-profit corporation OpenAI LP and its parent company, the non-profit OpenAI Inc.",
    },
  ],
  speakers: [
    {
      id: "1",
      name: "Geoffrey Hinton",
      avatar: "https://example.com/geoffrey-hinton.jpg",
      role: "Chief Scientific Advisor",
      company: "Vector Institute",
    },
    {
      id: "2",
      name: "Fei-Fei Li",
      avatar: "https://example.com/fei-fei-li.jpg",
      role: "Co-Director",
      company: "Stanford Institute for Human-Centered AI",
    },
    {
      id: "3",
      name: "Yoshua Bengio",
      avatar: "https://example.com/yoshua-bengio.jpg",
      role: "Scientific Director",
      company: "Mila - Quebec AI Institute",
    },
  ],
  prizes: [
    {
      id: "1",
      title: "Best Overall AI Project",
      description: "Awarded to the project that demonstrates the most innovative and impactful use of AI.",
      value: "$20,000",
    },
    {
      id: "2",
      title: "Most Promising AI Application",
      description: "Recognizing the AI application with the most potential for real-world impact.",
      value: "$10,000",
    },
    {
      id: "3",
      title: "Best Use of Ethical AI Principles",
      description: "Awarded to the project that best incorporates ethical considerations in AI development.",
      value: "$5,000",
    },
  ],
}

