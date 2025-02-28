import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Carousel } from "@/components/carousel"

// This would come from your API in a real application
const DUMMY_PROJECT = {
  id: "1",
  title: "w3up python",
  description:
    "Python client for w3up / storacha, allowing users to interact with storacha via python. This should allow for more users to easily integrate storacha into their application and thus make storacha more widely used.",
  longDescription:
    "The client is mainly made by looking at code from the javascript & golang client and then converting them into the python client. As there are a lot of libraries lacking in python for ipfs and uncanto those libraries were required to be ported into python as well.",
  images: [
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-HQnkRp5oMmIR6gZolJX41Qe31fE0KI.png",
    "/placeholder.svg",
    "/placeholder.svg",
  ],
  event: "ETHGLOBAL BANGKOK",
  liveDemo: "https://example.com/demo",
  sourceCode: "https://github.com/example/w3up-python",
}

export default function ProjectPage({ params }: { params: { id: string } }) {
  // In a real application, you would fetch the project data based on the ID
  const project = DUMMY_PROJECT

  return (
    <div className="container py-24 space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-bold mb-2">{project.title}</h1>
          <Badge variant="secondary">{project.event}</Badge>
        </div>
        <div className="space-x-4">
          <Button asChild>
            <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">
              Live Demo
            </a>
          </Button>
          <Button variant="outline" asChild>
            <a href={project.sourceCode} target="_blank" rel="noopener noreferrer">
              Source Code
            </a>
          </Button>
        </div>
      </div>

      <Carousel images={project.images} />

      <div className="prose prose-lg max-w-none">
        <h2>Project Description</h2>
        <p>{project.description}</p>
        <h2>How it's Made</h2>
        <p>{project.longDescription}</p>
      </div>
    </div>
  )
}

