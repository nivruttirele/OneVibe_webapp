"use client"

import { useEffect } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Instagram, Camera, Mail, Linkedin, Globe, Music, Settings } from "lucide-react"
import { useRouter } from "next/navigation"
import NavBar from "@/components/nav-bar"
import ProfileFeed from "@/components/profile-feed"
import { useAuth } from "@/hooks/use-auth"
import Link from "next/link"

export default function ProfilePage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  if (isLoading || !user) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <p>Loading...</p>
      </div>
    )
  }

  // Use Nivrutti's profile data for the logged-in user
  const userProfile = {
    name: "Nivrutti Rele",
    university: "Imperial College London",
    avatar: "/profile-photos/photo2.jpg",
    degree: "Civil Engineering",
    clubs: ["CivilSoc", "IndianSoc", "Archery Club", "Engineering Soc", "Motorsport Soc"],
    interests: ["F1", "Anime (mainly Solo Leveling and JJK)", "Sports"],
    bio: "Civil Engineering student passionate about F1 and anime. Love sports and motorsports. Always excited to discuss the latest Solo Leveling chapters and JJK theories!",
    socialLinks: {
      instagram: "@nivrutti_f1_fan",
      linkedin: "nivrutti-rele-civil",
      snapchat: "nivrutti_anime",
      email: "nivrutti@imperial.ac.uk",
    },
  }

  return (
    <main className="min-h-screen bg-white pt-14 pb-14">
      <NavBar />

      <div className="max-w-md mx-auto">
        <Card className="overflow-hidden">
          {/* Profile Header */}
          <div className="p-6">
            {/* Settings Button - Top Right */}
            <div className="flex justify-end mb-4">
              <Link href="/settings">
                <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
                  <Settings className="h-4 w-4" />
                  Settings
                </Button>
              </Link>
            </div>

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
                <Avatar className="h-24 w-24 mb-2 bg-black">
                  <AvatarImage
                    src={userProfile.avatar || "/placeholder.svg"}
                    alt="Profile"
                    className="object-contain"
                  />
                  <AvatarFallback className="bg-black text-white">{userProfile.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <h1 className="text-xl font-bold text-center">{userProfile.name}</h1>
                <p className="text-muted-foreground text-sm">{userProfile.university}</p>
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
              <p className="text-sm text-blue-700">{userProfile.bio}</p>
            </Card>

            {/* Academic Information Box */}
            <Card className="p-4 bg-gray-50 border border-gray-200 mb-6">
              {/* Field of Study Section */}
              <div className="mb-4 pb-3 border-b border-gray-200">
                <h3 className="text-sm font-semibold text-gray-700 mb-2">Field of Study</h3>
                <Badge variant="secondary" className="text-sm px-3 py-1">
                  {userProfile.degree}
                </Badge>
              </div>

              {/* University Clubs Section */}
              <div className="mb-4 pb-3 border-b border-gray-200">
                <h3 className="text-sm font-semibold text-gray-700 mb-2">University Clubs</h3>
                <div className="flex flex-wrap gap-1">
                  {userProfile.clubs.map((club, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {club}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Interests Section */}
              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-2">Interests</h3>
                <div className="flex flex-wrap gap-1">
                  {userProfile.interests.map((interest, index) => (
                    <Badge key={index} variant="default" className="text-xs bg-blue-100 text-blue-800">
                      {interest}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          {/* Profile Posts with Prompts */}
          <div className="p-6 pt-0">
            <ProfileFeed />
          </div>
        </Card>
      </div>
    </main>
  )
}
