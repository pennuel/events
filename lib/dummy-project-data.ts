export const dummyProjectData = {
  project: {
    status: "in_progress", // Can be "not_started", "in_progress", or "done"
    data: {
      name: "Decentralized Identity Verification",
      description: "A blockchain-based solution for secure and private identity verification.",
      sector: "Blockchain",
      justification:
        "To provide a more secure and user-controlled method of identity verification for various online services.",
      imageUrl: "https://example.com/project-image.jpg",
    },
    submission: {
      status: false,
      data: {
        githubLink: "",
        youtubeLink: "",
      },
    },
  },
  team: {
    status: "incomplete", // Can be "not_started", "incomplete", or "complete"
    members: [
      {
        name: "Alice Johnson",
        role: "Blockchain Developer",
      },
      {
        name: "Bob Smith",
        role: "Frontend Developer",
      },
    ],
  },
}

