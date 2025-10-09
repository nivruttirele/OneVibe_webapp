import { Card } from "@/components/ui/card"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { PlusCircle } from "lucide-react"

export default function ProfilePhotos() {
  const photos = [
    { id: 1, src: "/placeholder.svg?height=300&width=400", alt: "Photo 1" },
    { id: 2, src: "/placeholder.svg?height=300&width=400", alt: "Photo 2" },
    { id: 3, src: "/placeholder.svg?height=300&width=400", alt: "Photo 3" },
    { id: 4, src: "/placeholder.svg?height=300&width=400", alt: "Photo 4" },
    { id: 5, src: "/placeholder.svg?height=300&width=400", alt: "Photo 5" },
  ]

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-medium">My Photos</h2>
        <Button variant="outline" size="sm" className="flex items-center gap-1">
          <PlusCircle className="h-4 w-4" />
          Add Photo
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {photos.map((photo) => (
          <Card key={photo.id} className="overflow-hidden">
            <div className="relative aspect-square">
              <Image src={photo.src || "/placeholder.svg"} alt={photo.alt} fill className="object-cover" />
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
