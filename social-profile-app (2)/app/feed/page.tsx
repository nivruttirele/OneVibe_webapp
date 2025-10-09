"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import NavBar from "@/components/nav-bar"
import FeedPost from "@/components/feed-post"
import ImageScanner from "@/components/image-scanner"
import { useAuth } from "@/hooks/use-auth"
import { useBubbleAPI } from "@/hooks/use-bubble-api"

export default function FeedPage() {
  const { user, isLoading } = useAuth()
  const { fetchPosts } = useBubbleAPI()
  const router = useRouter()
  const [posts, setPosts] = useState<any[]>([])
  const [loadingPosts, setLoadingPosts] = useState(true)
  const [showScanner, setShowScanner] = useState(false)

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const fetchedPosts = await fetchPosts()
        setPosts(fetchedPosts)
      } catch (error) {
        console.error("Failed to load posts:", error)
      } finally {
        setLoadingPosts(false)
      }
    }

    if (user) {
      loadPosts()
    }
  }, [user, fetchPosts])

  const handleImageClick = () => {
    setShowScanner(true)
  }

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

      <div className="max-w-md mx-auto">
        {loadingPosts ? (
          <div className="flex items-center justify-center py-8">
            <p>Loading posts...</p>
          </div>
        ) : (
          <div className="space-y-0">
            {posts.map((post, index) => (
              <FeedPost key={post.id || index} post={post} onImageClick={handleImageClick} />
            ))}
          </div>
        )}
      </div>

      {showScanner && <ImageScanner onClose={() => setShowScanner(false)} />}
    </main>
  )
}
