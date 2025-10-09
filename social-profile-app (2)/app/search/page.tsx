"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Search, MessageCircle, User } from "lucide-react"
import NavBar from "@/components/nav-bar"
import { useAuth } from "@/hooks/use-auth"
import { useBubbleAPI } from "@/hooks/use-bubble-api"
import Link from "next/link"

interface UserProfile {
  id: string
  name: string
  university: string
  avatar: string
  degree: string
  clubs: string[]
  interests: string[]
  bio: string
}

export default function SearchPage() {
  const { user, isLoading } = useAuth()
  const { fetchProfiles, searchProfiles } = useBubbleAPI()
  const router = useRouter()

  const [searchQuery, setSearchQuery] = useState("")
  const [profiles, setProfiles] = useState<UserProfile[]>([])
  const [filteredProfiles, setFilteredProfiles] = useState<UserProfile[]>([])
  const [loadingProfiles, setLoadingProfiles] = useState(true)
  const [selectedFilter, setSelectedFilter] = useState<"all" | "name" | "university" | "degree" | "interests">("all")

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  useEffect(() => {
    const loadProfiles = async () => {
      try {
        const fetchedProfiles = await fetchProfiles()
        // Filter out the current user's profile
        const otherProfiles = fetchedProfiles.filter((profile: UserProfile) => profile.id !== user?.id)
        setProfiles(otherProfiles)
        setFilteredProfiles(otherProfiles)
      } catch (error) {
        console.error("Failed to load profiles:", error)
      } finally {
        setLoadingProfiles(false)
      }
    }

    if (user) {
      loadProfiles()
    }
  }, [user, fetchProfiles])

  useEffect(() => {
    const performSearch = async () => {
      if (!searchQuery.trim()) {
        // Filter out current user's profile from all profiles
        const otherProfiles = profiles.filter((profile) => profile.id !== user?.id)
        setFilteredProfiles(otherProfiles)
        return
      }

      try {
        // Use the search function that excludes current user
        const searchResults = await searchProfiles(searchQuery, selectedFilter, user?.id)
        setFilteredProfiles(searchResults)
      } catch (error) {
        console.error("Search failed:", error)
        // Fallback to local filtering
        const query = searchQuery.toLowerCase()
        const filtered = profiles.filter((profile) => {
          // Exclude current user
          if (profile.id === user?.id) return false

          switch (selectedFilter) {
            case "name":
              return profile.name.toLowerCase().includes(query)
            case "university":
              return profile.university.toLowerCase().includes(query)
            case "degree":
              return profile.degree.toLowerCase().includes(query)
            case "interests":
              return profile.interests.some((interest) => interest.toLowerCase().includes(query))
            default:
              return (
                profile.name.toLowerCase().includes(query) ||
                profile.university.toLowerCase().includes(query) ||
                profile.degree.toLowerCase().includes(query) ||
                profile.interests.some((interest) => interest.toLowerCase().includes(query)) ||
                profile.clubs.some((club) => club.toLowerCase().includes(query)) ||
                profile.bio.toLowerCase().includes(query)
              )
          }
        })
        setFilteredProfiles(filtered)
      }
    }

    performSearch()
  }, [searchQuery, profiles, selectedFilter, user?.id, searchProfiles])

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

      <div className="max-w-md mx-auto px-4 py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-4">Search Profiles</h1>

          {/* Search Input */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search students..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Filter Options */}
          <div className="flex gap-2 mb-4 overflow-x-auto">
            <Button
              variant={selectedFilter === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedFilter("all")}
              className="whitespace-nowrap"
            >
              All
            </Button>
            <Button
              variant={selectedFilter === "name" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedFilter("name")}
              className="whitespace-nowrap"
            >
              Name
            </Button>
            <Button
              variant={selectedFilter === "university" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedFilter("university")}
              className="whitespace-nowrap"
            >
              University
            </Button>
            <Button
              variant={selectedFilter === "degree" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedFilter("degree")}
              className="whitespace-nowrap"
            >
              Degree
            </Button>
            <Button
              variant={selectedFilter === "interests" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedFilter("interests")}
              className="whitespace-nowrap"
            >
              Interests
            </Button>
          </div>

          {/* Results Count */}
          <p className="text-sm text-gray-600 mb-4">
            {filteredProfiles.length} profile{filteredProfiles.length !== 1 ? "s" : ""} found
          </p>
        </div>

        {/* Loading State */}
        {loadingProfiles ? (
          <div className="flex items-center justify-center py-8">
            <p>Loading profiles...</p>
          </div>
        ) : (
          /* Search Results */
          <div className="space-y-4">
            {filteredProfiles.length === 0 ? (
              <Card className="p-8 text-center">
                <Search className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No profiles found</h3>
                <p className="text-gray-500">
                  {searchQuery
                    ? `No results for "${searchQuery}". Try a different search term.`
                    : "No other profiles available at the moment."}
                </p>
              </Card>
            ) : (
              filteredProfiles.map((profile) => (
                <Card key={profile.id} className="p-4">
                  <div className="flex items-start space-x-4">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={profile.avatar || "/placeholder.svg"} alt={profile.name} />
                      <AvatarFallback>{profile.name.charAt(0)}</AvatarFallback>
                    </Avatar>

                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-semibold text-lg">{profile.name}</h3>
                          <p className="text-sm text-gray-600">{profile.university}</p>
                        </div>
                        <div className="flex gap-2">
                          <Link href={`/profile/${profile.id}`}>
                            <Button size="sm" variant="outline">
                              <User className="h-4 w-4 mr-1" />
                              View
                            </Button>
                          </Link>
                          <Button size="sm">
                            <MessageCircle className="h-4 w-4 mr-1" />
                            Chat
                          </Button>
                        </div>
                      </div>

                      <div className="mb-3">
                        <Badge variant="secondary" className="text-xs">
                          {profile.degree}
                        </Badge>
                      </div>

                      {profile.interests.length > 0 && (
                        <div className="mb-3">
                          <div className="flex flex-wrap gap-1">
                            {profile.interests.slice(0, 3).map((interest, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {interest}
                              </Badge>
                            ))}
                            {profile.interests.length > 3 && (
                              <Badge variant="outline" className="text-xs">
                                +{profile.interests.length - 3} more
                              </Badge>
                            )}
                          </div>
                        </div>
                      )}

                      {profile.bio && <p className="text-sm text-gray-700 line-clamp-2">{profile.bio}</p>}
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        )}
      </div>
    </main>
  )
}
