"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { MessageCircle } from "lucide-react"
import NavBar from "@/components/nav-bar"
import SocialLinks from "@/components/social-links"
import ProfileFeed from "@/components/profile-feed"

export default function DemoPage() {
  const demoUser = {
    name: "Demo User",
    email: "demo@example.com",
  }

  return (
    <main className="min-h-screen bg-white pt-14 pb-14">
      <NavBar />

      <div className="container mx-auto px-4 py-6">
        <div className="bg-yellow-100 p-4 rounded-lg mb-4 text-center">
          <p className="text-yellow-800">
            You are viewing the demo version.{" "}
            <a href="/login" className="underline">
              Log in
            </a>{" "}
            or{" "}
            <a href="/register" className="underline">
              register
            </a>{" "}
            for the full experience.
          </p>
        </div>

        <Card className="overflow-hidden">
          <div className="flex flex-col md:flex-row p-6 gap-6">
            {/* Profile Picture Section */}
            <div className="flex-shrink-0 flex flex-col items-center">
              <Avatar className="h-32 w-32 md:h-48 md:w-48">
                <AvatarImage src="/placeholder.svg?height=192&width=192" alt="Profile" />
                <AvatarFallback>{demoUser.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <h1 className="mt-4 text-2xl font-bold">{demoUser.name}</h1>
              <p className="text-muted-foreground">New York, NY</p>
            </div>

            {/* Social Links Section */}
            <div className="flex-grow">
              <SocialLinks />
            </div>

            {/* Chat Button Section */}
            <div className="flex-shrink-0 flex items-start">
              <Button className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4" />
                Chat
              </Button>
            </div>
          </div>

          {/* Scrollable Feed with Photos and Prompts */}
          <div className="p-6 pt-0">
            <ProfileFeed />
          </div>
        </Card>
      </div>
    </main>
  )
}
