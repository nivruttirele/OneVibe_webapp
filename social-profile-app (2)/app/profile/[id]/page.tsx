"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Instagram, Camera, Mail, Linkedin, Globe, Music, MessageCircle, ArrowLeft } from "lucide-react"
import NavBar from "@/components/nav-bar"
import Image from "next/image"
import Link from "next/link"
import { useBubbleAPI } from "@/hooks/use-bubble-api"
import ChatWindow from "@/components/chat-window"
import { useAuth } from "@/hooks/use-auth"

interface UserProfile {
  id: string
  name: string
  university: string
  avatar: string
  photos: string[]
  degree: string
  clubs: string[]
  interests: string[]
  bio: string
  socialLinks?: {
    instagram?: string
    snapchat?: string
    tiktok?: string
    email?: string
    linkedin?: string
    website?: string
  }
}

// Custom posts for specific users
const getCustomPosts = (profileId: string) => {
  if (profileId === "nivrutti_profile") {
    return [
      {
        id: 1,
        type: "photo",
        src: "/profile-photos/photo1.jpg",
        caption: "Great night out with friends! 🎉 Always love catching up with everyone.",
      },
      {
        id: 2,
        type: "prompt",
        question: "A life goal of mine",
        answer: "To go for a whole F1 season in the paddocks and experience every race weekend from behind the scenes!",
      },
      {
        id: 3,
        type: "photo",
        src: "/profile-photos/photo3.jpg",
        caption: "Exploring the city in style 🏙️ Love the urban architecture and energy.",
      },
      {
        id: 4,
        type: "prompt",
        question: "I geek out on",
        answer:
          "F1 racing strategies and anime! Currently obsessed with Solo Leveling and can't stop theorizing about JJK. Also love analyzing sports tactics and engineering marvels.",
      },
    ]
  }

  if (profileId === "ishaaq_profile") {
    return [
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
        answer:
          "F1 and One Piece! I can talk for hours about racing strategies or the latest manga chapters. Both are pure passion for me.",
      },
      {
        id: 5,
        type: "photo",
        src: "/ishaaq-photos/photo4.jpg",
        caption: "Night out with city views 🌃 Sometimes you need to dress up and enjoy the finer things.",
      },
    ]
  }

  if (profileId === "prateek_profile") {
    return [
      {
        id: 1,
        type: "photo",
        src: "/prateek-photos/photo1.jpg",
        caption:
          "Sydney nights hit different! 🌃 The Opera House never gets old, especially with these city reflections.",
      },
      {
        id: 2,
        type: "prompt",
        question: "A life goal of mine",
        answer:
          "To travel to every continent and experience the most thrilling adventure sports each place has to offer!",
      },
      {
        id: 3,
        type: "photo",
        src: "/prateek-photos/photo2.jpg",
        caption: "Wakeboarding session! 🏄‍♂️ Nothing beats the adrenaline rush of cutting through the water.",
      },
      {
        id: 4,
        type: "photo",
        src: "/prateek-photos/photo3.jpg",
        caption: "Found this perfect spot with my mate! 🌳 Sometimes the best adventures are the simple ones.",
      },
      {
        id: 5,
        type: "prompt",
        question: "I geek out on",
        answer:
          "Engineering marvels and extreme sports! I love analyzing the mechanics behind adventure sports equipment and how engineering makes these experiences possible.",
      },
      {
        id: 6,
        type: "photo",
        src: "/prateek-photos/photo6.jpg",
        caption: "Good times with the crew! 😎 These are the moments that make university life unforgettable.",
      },
    ]
  }

  // Default posts for other profiles
  return [
    {
      id: 1,
      type: "photo",
      src: "/placeholder.svg?height=400&width=400",
      caption: "Living my best life! 📸",
    },
    {
      id: 2,
      type: "prompt",
      question: "A life goal of mine",
      answer: "To make a positive impact in my field and help others along the way.",
    },
  ]
}

export default function DynamicProfilePage() {
  const params = useParams()
  const profileId = params.id as string
  const { fetchProfiles } = useBubbleAPI()
  const { user } = useAuth()
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [showChat, setShowChat] = useState(false)

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const profiles = await fetchProfiles()
        const foundProfile = profiles.find((p: UserProfile) => p.id === profileId)
        setProfile(foundProfile || null)
      } catch (error) {
        console.error("Failed to load profile:", error)
      } finally {
        setLoading(false)
      }
    }

    if (profileId) {
      loadProfile()
    }
  }, [profileId, fetchProfiles])

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <p>Loading profile...</p>
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Profile Not Found</h1>
          <p className="text-gray-600 mb-4">The profile you're looking for doesn't exist.</p>
          <Link href="/search">
            <Button>Back to Search</Button>
          </Link>
        </div>
      </div>
    )
  }

  const posts = getCustomPosts(profileId)

  return (
    <main className="min-h-screen bg-white pt-14 pb-14">
      <NavBar />

      <div className="max-w-md mx-auto">
        <Card className="overflow-hidden">
          {/* Back Button */}
          <div className="p-4 border-b">
            <Link href="/search">
              <Button variant="ghost" size="sm" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Search
              </Button>
            </Link>
          </div>

          {/* Profile Header */}
          <div className="p-6">
            {/* Profile Picture Centered with Social Links on Sides */}
            <div className="flex items-center justify-between mb-6">
              {/* Left Personal Social Links */}
              <div className="flex flex-col space-y-2 w-20">
                {profile.socialLinks?.instagram && (
                  <Button variant="outline" size="sm" className="flex items-center justify-center bg-transparent p-2">
                    <Instagram className="h-4 w-4 text-pink-500" />
                  </Button>
                )}
                {profile.socialLinks?.snapchat && (
                  <Button variant="outline" size="sm" className="flex items-center justify-center bg-transparent p-2">
                    <Camera className="h-4 w-4 text-yellow-500" />
                  </Button>
                )}
                {profile.socialLinks?.tiktok && (
                  <Button variant="outline" size="sm" className="flex items-center justify-center bg-transparent p-2">
                    <Music className="h-4 w-4 text-black" />
                  </Button>
                )}
              </div>

              {/* Centered Profile Picture */}
              <div className="flex flex-col items-center">
                <Avatar className="h-24 w-24 mb-2 bg-black">
                  <AvatarImage
                    src={profile.avatar || "/placeholder.svg"}
                    alt={profile.name}
                    className="object-contain"
                  />
                  <AvatarFallback className="bg-black text-white">{profile.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <h1 className="text-xl font-bold text-center">{profile.name}</h1>
                <p className="text-muted-foreground text-sm">{profile.university}</p>
              </div>

              {/* Right Professional Links */}
              <div className="flex flex-col space-y-2 w-20">
                {profile.socialLinks?.email && (
                  <Button variant="outline" size="sm" className="flex items-center justify-center bg-transparent p-2">
                    <Mail className="h-4 w-4 text-gray-500" />
                  </Button>
                )}
                {profile.socialLinks?.linkedin && (
                  <Button variant="outline" size="sm" className="flex items-center justify-center bg-transparent p-2">
                    <Linkedin className="h-4 w-4 text-blue-500" />
                  </Button>
                )}
                {profile.socialLinks?.website && (
                  <Button variant="outline" size="sm" className="flex items-center justify-center bg-transparent p-2">
                    <Globe className="h-4 w-4 text-green-500" />
                  </Button>
                )}
              </div>
            </div>

            {/* Chat Button */}
            <div className="mb-4">
              <Button
                onClick={() => setShowChat(true)}
                className="w-full h-12 text-lg font-semibold flex items-center justify-center gap-2"
              >
                <MessageCircle className="h-5 w-5" />
                Chat with {profile.name.split(" ")[0]}
              </Button>
            </div>

            {/* Bio Section */}
            {profile.bio && (
              <Card className="p-4 bg-blue-50 border border-blue-200 mb-4">
                <h3 className="text-sm font-semibold text-blue-800 mb-2">About Me</h3>
                <p className="text-sm text-blue-700">{profile.bio}</p>
              </Card>
            )}

            {/* Academic Information Box */}
            <Card className="p-4 bg-gray-50 border border-gray-200 mb-6">
              {/* Field of Study Section */}
              <div className="mb-4 pb-3 border-b border-gray-200">
                <h3 className="text-sm font-semibold text-gray-700 mb-2">Field of Study</h3>
                <Badge variant="secondary" className="text-sm px-3 py-1">
                  {profile.degree}
                </Badge>
              </div>

              {/* University Clubs Section */}
              {profile.clubs && profile.clubs.length > 0 && (
                <div className="mb-4 pb-3 border-b border-gray-200">
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">University Clubs</h3>
                  <div className="flex flex-wrap gap-1">
                    {profile.clubs.map((club, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {club}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Interests Section */}
              {profile.interests && profile.interests.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">Interests</h3>
                  <div className="flex flex-wrap gap-1">
                    {profile.interests.map((interest, index) => (
                      <Badge key={index} variant="default" className="text-xs bg-blue-100 text-blue-800">
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          </div>

          {/* Profile Posts */}
          <div className="p-6 pt-0">
            <div className="space-y-6">
              <h2 className="text-lg font-medium">Posts ({posts.length})</h2>
              {posts.map((post) => (
                <Card key={post.id} className="p-4 border border-gray-200 shadow-sm">
                  {post.type === "photo" ? (
                    <>
                      {/* Photo */}
                      <div className="relative aspect-square overflow-hidden rounded-lg mb-3">
                        <Image
                          src={post.src || "/placeholder.svg"}
                          alt={`Post ${post.id}`}
                          fill
                          className="object-cover"
                        />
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

      {/* Chat Window */}
      {showChat && user && (
        <ChatWindow
          profile={{
            id: profile.id,
            name: profile.name,
            avatar: profile.avatar,
          }}
          currentUser={{
            id: user.id,
            name: user.name,
          }}
          onClose={() => setShowChat(false)}
        />
      )}
    </main>
  )
}
