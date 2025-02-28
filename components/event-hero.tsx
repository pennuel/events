import { Button } from "@/components/ui/button"

export function EventHero() {
  return (
    <div className="py-20 text-center">
      <img
        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-lN4rpEa3oxMnJWWLexPFBnBwsJAn9U.png"
        alt="Event logo"
        className="w-24 h-24 mx-auto mb-6"
      />
      <h1 className="text-4xl font-bold mb-4">Agentic Ethereum</h1>
      <p className="text-xl text-muted-foreground mb-4">January 31 – February 12, 2025</p>
      <p className="text-lg mb-8">Async hackathon</p>
      <Button size="lg">Apply to attend</Button>
    </div>
  )
}

