import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

interface Prize {
  id: string
  title: string
  description: string
  value: string
}

export function PrizesTab() {
  const [prizes, setPrizes] = useState<Prize[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const params = useParams()
  const eventId = params.id as string

  useEffect(() => {
    const fetchPrizes = async () => {
      try {
        const response = await fetch(`/api/events/${eventId}/prizes`)
        if (!response.ok) {
          throw new Error("Failed to fetch prizes")
        }
        const data = await response.json()
        setPrizes(data)
      } catch (err) {
        setError("Error fetching prizes data")
      } finally {
        setIsLoading(false)
      }
    }

    fetchPrizes()
  }, [eventId])

  if (isLoading)
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="p-4">
            <Skeleton className="h-6 w-3/4 mb-2" />
            <Skeleton className="h-8 w-1/2 mb-2" />
            <Skeleton className="h-4 w-full" />
          </Card>
        ))}
      </div>
    )
  if (error) return <div>{error}</div>
  if (prizes.length === 0) return <div>No prizes available</div>

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {prizes.map((prize) => (
        <Card key={prize.id} className="p-4">
          <h3 className="font-semibold mb-2">{prize.title}</h3>
          <p className="text-2xl font-bold mb-2">{prize.value}</p>
          <p className="text-sm text-muted-foreground">{prize.description}</p>
        </Card>
      ))}
    </div>
  )
}

