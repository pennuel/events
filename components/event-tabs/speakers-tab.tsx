import { Card } from "@/components/ui/card"

export function SpeakersTab() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {/* Example speaker card */}
      <Card className="p-4">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-full bg-muted" />
          <div>
            <h3 className="font-semibold">Speaker Name</h3>
            <p className="text-sm text-muted-foreground">Organization</p>
          </div>
        </div>
      </Card>
    </div>
  )
}

