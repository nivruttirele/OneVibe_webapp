"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Check, X } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import NavBar from "@/components/nav-bar"
import { useAuth } from "@/hooks/use-auth"

export default function MessagesPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  const messages = [
    {
      id: 1,
      name: "Alex Johnson",
      avatar: "/placeholder.svg?height=40&width=40",
      message: "Hey, I saw your profile and would love to connect!",
      time: "2 hours ago",
      pending: true,
    },
    {
      id: 2,
      name: "Sam Wilson",
      avatar: "/placeholder.svg?height=40&width=40",
      message: "Your photography skills are amazing!",
      time: "Yesterday",
      pending: true,
    },
    {
      id: 3,
      name: "Taylor Swift",
      avatar: "/placeholder.svg?height=40&width=40",
      message: "Let's collaborate on a project sometime.",
      time: "2 days ago",
      pending: false,
    },
  ]

  if (isLoading || !user) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <p>Loading...</p>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-white pt-14 pb-14">
      <NavBar />

      <div className="container mx-auto px-4 py-6">
        <Card className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">Messages</h1>
            <div className="text-sm text-muted-foreground">
              {messages.filter((m) => m.pending).length} pending requests
            </div>
          </div>

          <div className="space-y-4">
            {messages.map((message) => (
              <Card key={message.id} className="p-4">
                <div className="flex items-start gap-4">
                  <Avatar>
                    <AvatarImage src={message.avatar || "/placeholder.svg"} alt={message.name} />
                    <AvatarFallback>{message.name.charAt(0)}</AvatarFallback>
                  </Avatar>

                  <div className="flex-grow">
                    <div className="flex justify-between">
                      <Link href={`/profile/${message.id}`} className="font-medium hover:underline">
                        {message.name}
                      </Link>
                      <span className="text-xs text-muted-foreground">{message.time}</span>
                    </div>
                    <p className="text-sm mt-1">{message.message}</p>
                  </div>

                  {message.pending && (
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="h-8 w-8 p-0">
                        <X className="h-4 w-4" />
                        <span className="sr-only">Decline</span>
                      </Button>
                      <Button size="sm" className="h-8 w-8 p-0">
                        <Check className="h-4 w-4" />
                        <span className="sr-only">Accept</span>
                      </Button>
                    </div>
                  )}

                  {!message.pending && (
                    <Button size="sm" variant="outline">
                      View Chat
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </Card>
      </div>
    </main>
  )
}
