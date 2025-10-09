"use client"

import Image from "next/image"
import { MessageCircle } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

interface FeedPostProps {
  post: {
    id: string
    user: {
      name: string
      username: string
      avatar: string
      logo?: string
    }
    images: string[]
    caption: string
    degree: string
    clubs: string[]
    interests: string[]
    timestamp: string
  }
  onImageClick: () => void
}

export default function FeedPost({ post, onImageClick }: FeedPostProps) {
  return (
    <div className="bg-white border-b border-gray-200">
      {/* Header */}
      <div className="flex items-center justify-between p-3">
        <div className="flex items-center space-x-3">
          <Avatar className="h-8 w-8 bg-black">
            <AvatarImage 
              src={post.user.avatar || "/placeholder.svg"} 
              alt={post.user.name}
              className="object-contain"
            />
            <AvatarFallback className="bg-black text-white">{post.user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex items-center space-x-2">
            <span className="font-semibold text-sm">{post.user.username}</span>
            {post.user.logo && (
              <Image
                src={post.user.logo || "/placeholder.svg"}
                alt="User logo"
                width={16}
                height={16}
                className="object-contain"
              />
            )}
          </div>
        </div>
        <Button size="sm" className="flex items-center gap-1">
          <MessageCircle className="h-3 w-3" />
          Chat
        </Button>
      </div>

      {/* Student Info Bar */}
      <div className="px-3 pb-3">
        <div className="p-3 bg-gray-50 rounded-lg">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">Field of Study:</span>
              <Badge variant="secondary" className="text-xs">
                {post.degree}
              </Badge>
            </div>

            {post.clubs.length > 0 && (
              <div className="flex items-start space-x-2">
                <span className="text-sm font-medium text-gray-700 mt-1">Clubs:</span>
                <div className="flex flex-wrap gap-1">
                  {post.clubs.slice(0, 3).map((club, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {club}
                    </Badge>
                  ))}
                  {post.clubs.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{post.clubs.length - 3} more
                    </Badge>
                  )}
                </div>
              </div>
            )}

            {post.interests.length > 0 && (
              <div className="flex items-start space-x-2">
                <span className="text-sm font-medium text-gray-700 mt-1">Interests:</span>
                <div className="flex flex-wrap gap-1">
                  {post.interests.slice(0, 4).map((interest, index) => (
                    <Badge key={index} variant="default" className="text-xs bg-blue-100 text-blue-800">
                      {interest}
                    </Badge>
                  ))}
                  {post.interests.length > 4 && (
                    <Badge variant="default" className="text-xs bg-blue-100 text-blue-800">
                      +{post.interests.length - 4} more
                    </Badge>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Images */}
      <div className="relative">
        {post.images.length > 0 && (
          <div className="aspect-square bg-gray-100 overflow-hidden">
            <Image
              src={post.images[0] || "/placeholder.svg"}
              alt="Post image"
              width={400}
              height={400}
              className="w-full h-full object-cover cursor-pointer"
              onClick={onImageClick}
            />
          </div>
        )}
      </div>

      {/* Caption */}
      <div className="px-3 py-3">
        <span className="font-semibold text-sm mr-2">{post.user.username}</span>
        <span className="text-sm">{post.caption}</span>
      </div>

      {/* Timestamp */}
      <div className="px-3 pb-3">
        <span className="text-gray-500 text-xs uppercase">{post.timestamp}</span>
      </div>
    </div>
  )
}
