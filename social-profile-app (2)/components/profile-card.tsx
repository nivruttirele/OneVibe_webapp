"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { MessageCircle, Instagram, Linkedin, Camera, Globe, Mail, Music } from 'lucide-react'

interface ProfileCardProps {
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
      tiktok?: string
      email?: string
      linkedin?: string
      website?: string
    }
  }
  onImageClick: () => void
  onChatClick: (profile: any) => void
}

export default function ProfileCard({ profile, onImageClick, onChatClick }: ProfileCardProps) {
  return (
    <div className="bg-white border-b border-gray-200 p-4">
      {/* Profile Header - Centered with Social Links on Sides */}
      <div className="flex items-start justify-between mb-4">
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

        {/* Centered Profile */}
        <div className="flex flex-col items-center flex-1">
          <Avatar className="h-20 w-20 mb-2 bg-black">
            <AvatarImage 
              src={profile.avatar || "/placeholder.svg"} 
              alt={profile.name}
              className="object-contain"
            />
            <AvatarFallback className="bg-black text-white">{profile.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <h3 className="font-semibold text-lg text-center">{profile.name}</h3>
          <p className="text-sm text-muted-foreground text-center">{profile.university}</p>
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

      {/* Big Chat Button */}
      <div className="mb-4">
        <Button
          onClick={() => onChatClick(profile)}
          className="w-full h-12 text-lg font-semibold flex items-center justify-center gap-2"
        >
          <MessageCircle className="h-5 w-5" />
          Chat with {profile.name.split(" ")[0]}
        </Button>
      </div>

      {/* Academic Info Box */}
      <Card className="p-4 bg-gray-50 border border-gray-200 mb-4">
        {/* Field of Study Section */}
        <div className="mb-3 pb-3 border-b border-gray-200">
          <h3 className="text-sm font-semibold text-gray-700 mb-2">Field of Study</h3>
          <Badge variant="secondary" className="text-xs">
            {profile.degree}
          </Badge>
        </div>

        {/* University Clubs Section */}
        {profile.clubs.length > 0 && (
          <div className="mb-3 pb-3 border-b border-gray-200">
            <h3 className="text-sm font-semibold text-gray-700 mb-2">University Clubs</h3>
            <div className="flex flex-wrap gap-1">
              {profile.clubs.slice(0, 3).map((club, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {club}
                </Badge>
              ))}
              {profile.clubs.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{profile.clubs.length - 3} more
                </Badge>
              )}
            </div>
          </div>
        )}

        {/* Interests Section */}
        {profile.interests.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Interests</h3>
            <div className="flex flex-wrap gap-1">
              {profile.interests.slice(0, 4).map((interest, index) => (
                <Badge key={index} variant="default" className="text-xs bg-blue-100 text-blue-800">
                  {interest}
                </Badge>
              ))}
              {profile.interests.length > 4 && (
                <Badge variant="default" className="text-xs bg-blue-100 text-blue-800">
                  +{profile.interests.length - 4} more
                </Badge>
              )}
            </div>
          </div>
        )}
      </Card>

      {/* Photos */}
      {profile.photos.length > 0 && (
        <div className="space-y-3">
          {profile.photos.map((photo, index) => (
            <div key={index} className="space-y-2">
              <div className="relative aspect-square overflow-hidden rounded-lg cursor-pointer" onClick={onImageClick}>
                <Image src={photo || "/placeholder.svg"} alt={`Photo ${index + 1}`} fill className="object-cover" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Bio/Caption */}
      {profile.bio && (
        <div className="mt-3 p-3 bg-gray-50 rounded-lg">
          <p className="text-sm">{profile.bio}</p>
        </div>
      )}
    </div>
  )
}
