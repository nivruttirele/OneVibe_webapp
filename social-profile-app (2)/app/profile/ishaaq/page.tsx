"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Instagram, Camera, Mail, Linkedin, Globe, Music } from 'lucide-react'
import NavBar from "@/components/nav-bar"
import Image from "next/image"

// Ishaaq's custom posts
const ishaaqPosts = [
  {
    id: 1,
    type: "photo",
    src: "/ishaaq-photos/photo1.jpg",
    caption: "Contemplating life in the hallway 🤔 Sometimes the best thoughts come in quiet moments.",
  },
  {
    id: 2,
    type: "prompt",
    question: "A life goal of mine",
    answer: "To not die lonely. I want to build meaningful connections and have people who truly know me.",
  },
  {
    id: 3,
    type: "photo",
    src: "/ishaaq-photos/photo2.jpg",
    caption: "Mirror selfie in the laundry room because why not? 📸 Making the mundane moments count.",
  },
  {
    id: 4,
    type: "prompt",
    question: "I geek out on",
    answer: "F1 and One Piece! I can talk for hours about racing strategies or the latest manga chapters. Both are pure passion for me.",
  },
  {
    id: 5,
    type: "photo",
    src: "/ishaaq-photos/photo4.jpg",
    caption: "Night out with city views 🌃 Sometimes you need to dress up and enjoy the finer things.",
  },
]

export default function IshaaqProfilePage() {
  return (
    <main className="min-h-screen bg-white pt-14 pb-14">
      <NavBar />

      <div className="max-w-md mx-auto">
        <Card className="overflow-hidden">
          {/* Profile Header */}
          <div className="p-6">
            {/* Profile Picture Centered with Social Links on Sides */}
            <div className="flex items-center justify-between mb-6">
              {/* Left Personal Social Links */}
              <div className="flex flex-col space-y-2 w-20">
                <Button variant="outline" size="sm" className="flex items-center justify-center bg-transparent p-2">
                  <Instagram className="h-4 w-4 text-pink-500" />
                </Button>
                <Button variant="outline" size="sm" className="flex items-center justify-center bg-transparent p-2">
                  <Camera className="h-4 w-4 text-yellow-500" />
                </Button>
                <Button variant="outline" size="sm" className="flex items-center justify-center bg-transparent p-2">
                  <Music className="h-4 w-4 text-black" />
                </Button>
              </div>

              {/* Centered Profile Picture */}
              <div className="flex flex-col items-center">
                <Avatar className="h-24 w-24 mb-2">
                  <AvatarImage src="/ishaaq-photos/photo3.jpg" alt="Ishaaq Mohammad" />
                  <AvatarFallback>IM</AvatarFallback>
                </Avatar>
                <h1 className="text-xl font-bold text-center">Ishaaq Mohammad</h1>
                <p className="text-muted-foreground text-sm">University of Manchester</p>
              </div>

              {/* Right Professional Links */}
              <div className="flex flex-col space-y-2 w-20">
                <Button variant="outline" size="sm" className="flex items-center justify-center bg-transparent p-2">
                  <Mail className="h-4 w-4 text-gray-500" />
                </Button>
                <Button variant="outline" size="sm" className="flex items-center justify-center bg-transparent p-2">
                  <Linkedin className="h-4 w-4 text-blue-500" />
                </Button>
                <Button variant="outline" size="sm" className="flex items-center justify-center bg-transparent p-2">
                  <Globe className="h-4 w-4 text-green-500" />
                </Button>
              </div>
            </div>

            {/* Bio Section */}
            <Card className="p-4 bg-blue-50 border border-blue-200 mb-4">
              <h3 className="text-sm font-semibold text-blue-800 mb-2">About Me</h3>
              <p className="text-sm text-blue-700">I'm someone who seems closed off until you get to know me and after that you can't get rid of me</p>
            </Card>

            {/* Academic Information Box */}
            <Card className="p-4 bg-gray-50 border border-gray-200 mb-6">
              {/* Field of Study Section */}
              <div className="mb-4 pb-3 border-b border-gray-200">
                <h3 className="text-sm font-semibold text-gray-700 mb-2">Field of Study</h3>
                <Badge variant="secondary" className="text-sm px-3 py-1">
                  Software Engineering
                </Badge>
              </div>

              {/* University Clubs Section */}
              <div className="mb-4 pb-3 border-b border-gray-200">
                <h3 className="text-sm font-semibold text-gray-700 mb-2">University Clubs</h3>
                <div className="flex flex-wrap gap-1">
                  <Badge variant="outline" className="text-xs">
                    Motorsport Society
                  </Badge>
                </div>
              </div>

              {/* Interests Section */}
              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-2">Interests</h3>
                <div className="flex flex-wrap gap-1">
                  <Badge variant="default" className="text-xs bg-blue-100 text-blue-800">
                    F1
                  </Badge>
                  <Badge variant="default" className="text-xs bg-blue-100 text-blue-800">
                    Food
                  </Badge>
                  <Badge variant="default" className="text-xs bg-blue-100 text-blue-800">
                    Cars
                  </Badge>
                </div>
              </div>
            </Card>
          </div>

          {/* Profile Posts */}
          <div className="p-6 pt-0">
            <div className="space-y-6">
              {ishaaqPosts.map((post) => (
                <Card key={post.id} className="p-4 border border-gray-200 shadow-sm">
                  {post.type === "photo" ? (
                    <>
                      {/* Photo */}
                      <div className="relative aspect-square overflow-hidden rounded-lg mb-3">
                        <Image src={post.src || "/placeholder.svg"} alt={`Post ${post.id}`} fill className="object-cover" />
                      </div>
                      {/* Caption */}
                      {post.caption && (
                        <div className="pt-2 border-t border-gray-100">
                          <p className="text-sm leading-relaxed">{post.caption}</p>
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      {/* Question */}
                      <div className="mb-3">
                        <h3 className="font-semibold text-gray-800 text-sm mb-2 leading-relaxed">{post.question}</h3>
                      </div>
                      {/* Answer */}
                      <div className="pt-2 border-t border-gray-100">
                        <p className="text-sm text-gray-700 leading-relaxed">{post.answer}</p>
                      </div>
                    </>
                  )}
                </Card>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </main>
  )
}
