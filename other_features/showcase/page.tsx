import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ProjectCard } from "@/components/project-card"

// This would come from your API in a real application
const DUMMY_PROJECTS = [
  {
    id: "1",
    title: "w3up python",
    description: "Python client for w3up / storacha, allowing users to interact with storacha via python.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-HQnkRp5oMmIR6gZolJX41Qe31fE0KI.png",
    event: "ETHGLOBAL BANGKOK",
  },
  {
    id: "2",
    title: "NexusPay",
    description:
      "Nexus Pay enables instant cross-chain USDC payments between Ethereum & Layer 2s using Circle's CCTP (Cross-Chain Transfer Protocol). It allows merchants to accept payments on high-speed, low-cost L2 networks while receiving funds on their preferred chain.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-02-03%20152754-ijAri4XtydxpKSruColR5bS5YYYxLD.png",
    event: "ETHGLOBAL NEW YORK",
  },
  {
    id: "3",
    title: "M",
    description: "The project was intra-block lending (intra-block lending is lending within a block, not a FlashLoan)",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-02-03%20152754-ijAri4XtydxpKSruColR5bS5YYYxLD.png",
    event: "ETHGLOBAL BANGKOK",
  },
  // Add more dummy projects as needed...
]

export default function ShowcasePage() {
  return (
    <div className="container py-24 space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-4">Find a Project</h1>
        <p className="text-xl text-muted-foreground">Check out the projects created at past events</p>
      </div>

      <div className="flex gap-4">
        <Input placeholder="Search..." className="max-w-sm" />
        <Select>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select events" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Events</SelectItem>
            <SelectItem value="bangkok">ETHGlobal Bangkok</SelectItem>
            <SelectItem value="newyork">ETHGlobal New York</SelectItem>
            {/* Add more events as needed */}
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {DUMMY_PROJECTS.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </div>
  )
}

