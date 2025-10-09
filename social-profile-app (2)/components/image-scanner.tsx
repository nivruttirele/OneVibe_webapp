"use client"

import { useEffect, useState } from "react"
import { X, GraduationCap, Users, Heart, Instagram, Linkedin, Camera, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

interface ImageScannerProps {
  profile: {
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
      linkedin?: string
      website?: string
    }
  }
  onClose: () => void
}

export default function ImageScanner({ profile, onClose }: ImageScannerProps) {
  const [isScanning, setIsScanning] = useState(true)
  const [showProfile, setShowProfile] = useState(false)

  useEffect(() => {
    // Simulate scanning process
    const timer = setTimeout(() => {
      setIsScanning(false)
      setShowProfile(true)

      // Call the Bubble workflow API
      fetch("https://njoiniv-38139.bubbleapps.io/version-test/api/1.1/wf", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          profile_id: profile.id,
          action: "view_profile",
        }),
      }).catch(console.error)
    }, 2000)

    return () => clearTimeout(timer)
  }, [profile.id])

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
      <div className="relative w-full max-w-sm mx-auto max-h-[90vh] overflow-y-auto">
        <Button
          variant="ghost"
          size="sm"
          className="absolute top-4 right-4 z-10 text-white hover:bg-white/20"
          onClick={onClose}
        >
          <X className="h-6 w-6" />
        </Button>

        {isScanning ? (
          <Card className="bg-white rounded-lg p-6 text-center">
            <div className="mb-4">
              <div className="w-16 h-16 mx-auto border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
            <h3 className="text-lg font-semibold mb-2">Scanning Profile...</h3>
            <p className="text-gray-600 text-sm">Analyzing profile information</p>
          </Card>
        ) : (
          <Card className="bg-white rounded-lg p-6">
            {/* Profile Header */}
            <div className="text-center mb-6">
              <Avatar className="h-24 w-24 mx-auto mb-3">
                <AvatarImage src={profile.avatar || "/placeholder.svg"} alt={profile.name} />
                <AvatarFallback>{profile.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <h2 className="text-xl font-bold">{profile.name}</h2>
              <p className="text-muted-foreground">{profile.university}</p>
            </div>

            {/* Academic Info */}
            <div className="space-y-4 mb-6">
              <div className="flex items-center space-x-2">
                <GraduationCap className="h-4 w-4 text-blue-500" />
                <span className="text-sm font-medium">Field of Study:</span>
                <Badge variant="secondary" className="text-xs">
                  {profile.degree}
                </Badge>
              </div>

              {profile.clubs.length > 0 && (
                <div className="flex items-start space-x-2">
                  <Users className="h-4 w-4 text-green-500 mt-1" />
                  <div>
                    <span className="text-sm font-medium">Clubs & Activities:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {profile.clubs.map((club, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {club}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {profile.interests.length > 0 && (
                <div className="flex items-start space-x-2">
                  <Heart className="h-4 w-4 text-red-500 mt-1" />
                  <div>
                    <span className="text-sm font-medium">Interests:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {profile.interests.map((interest, index) => (
                        <Badge key={index} variant="default" className="text-xs bg-blue-100 text-blue-800">
                          {interest}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bio */}
            {profile.bio && (
              <div className="mb-6">
                <h3 className="font-medium mb-2">About</h3>
                <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">{profile.bio}</p>
              </div>
            )}

            {/* Social Media Links */}
            {profile.socialLinks && (
              <div className="mb-6">
                <h3 className="font-medium mb-3">Connect</h3>
                <div className="grid grid-cols-2 gap-2">
                  {profile.socialLinks.instagram && (
                    <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
                      <Instagram className="h-4 w-4" />
                      <span className="text-xs">Instagram</span>
                    </Button>
                  )}
                  {profile.socialLinks.snapchat && (
                    <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
                      <Camera className="h-4 w-4" />
                      <span className="text-xs">Snapchat</span>
                    </Button>
                  )}
                  {profile.socialLinks.linkedin && (
                    <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
                      <Linkedin className="h-4 w-4" />
                      <span className="text-xs">LinkedIn</span>
                    </Button>
                  )}
                  {profile.socialLinks.website && (
                    <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
                      <Globe className="h-4 w-4" />
                      <span className="text-xs">Portfolio</span>
                    </Button>
                  )}
                </div>
              </div>
            )}

            {/* Photos */}
            {profile.photos.length > 0 && (
              <div className="mb-6">
                <h3 className="font-medium mb-3">Photos</h3>
                <div className="grid grid-cols-2 gap-2">
                  {profile.photos.slice(0, 4).map((photo, index) => (
                    <div key={index} className="relative aspect-square overflow-hidden rounded-lg">
                      <Image
                        src={photo || "/placeholder.svg"}
                        alt={`Photo ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex space-x-2">
              <Button className="flex-1">Connect</Button>
              <Button variant="outline" className="flex-1 bg-transparent">
                Message
              </Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
