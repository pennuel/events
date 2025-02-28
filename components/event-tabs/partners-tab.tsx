import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

interface Partner {
  id: string
  name: string
  logo: string
  description: string
}

export function PartnersTab() {
  const [partners, setPartners] = useState<Partner[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const params = useParams()
  const eventId = params.id as string

  useEffect(() => {
    const fetchPartners = async () => {
      try {
        const response = await fetch(`/api/events/${eventId}/partners`)
        if (!response.ok) {
          throw new Error("Failed to fetch partners")
        }
        const data = await response.json()
        setPartners(data)
      } catch (err) {
        setError("Error fetching partners data")
      } finally {
        setIsLoading(false)
      }
    }

    fetchPartners()
  }, [eventId])

  if (isLoading)
    return (
      <div className="grid gap-6 md:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <Card key={i} className="p-4">
            <Skeleton className="w-full h-32 mb-4" />
            <Skeleton className="h-6 w-3/4 mb-2" />
            <Skeleton className="h-4 w-full" />
          </Card>
        ))}
      </div>
    )
  if (error) return <div>{error}</div>
  if (partners.length === 0) return <div>No partners available</div>

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {partners.map((partner) => (
        <Card key={partner.id} className="p-4">
          <img
            src={partner.logo || "/placeholder.svg"}
            alt={partner.name}
            className="w-full h-32 object-contain mb-4"
          />
          <h3 className="font-semibold">{partner.name}</h3>
          <p className="text-sm text-muted-foreground">{partner.description}</p>
        </Card>
      ))}
    </div>
  )
}

