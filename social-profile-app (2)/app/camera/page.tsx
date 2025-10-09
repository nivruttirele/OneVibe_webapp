"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import NavBar from "@/components/nav-bar"
import { useAuth } from "@/hooks/use-auth"
import { Search, QrCode } from "lucide-react"

export default function CameraPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [searchCode, setSearchCode] = useState("")
  const [isSearching, setIsSearching] = useState(false)

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  const handleSearch = async () => {
    if (!searchCode.trim()) return

    setIsSearching(true)

    try {
      // Call the Bubble API to search for profiles
      const response = await fetch("https://njoiniv-38139.bubbleapps.io/version-test/api/1.1/wf", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          search_code: searchCode,
          action: "search_profile",
        }),
      })

      if (response.ok) {
        const data = await response.json()
        // Handle successful search - redirect to profile or show results
        console.log("Search results:", data)
      } else {
        console.error("Search failed")
      }
    } catch (error) {
      console.error("Search error:", error)
    } finally {
      setIsSearching(false)
    }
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

      <div className="max-w-md mx-auto px-4 py-6">
        <Card className="p-6">
          <div className="text-center mb-6">
            <QrCode className="h-16 w-16 mx-auto mb-4 text-gray-400" />
            <h1 className="text-2xl font-bold">Find Profiles</h1>
            <p className="text-muted-foreground">Enter a profile code to find other students</p>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Input
                placeholder="Enter profile code..."
                value={searchCode}
                onChange={(e) => setSearchCode(e.target.value)}
                className="text-center text-lg"
              />
            </div>

            <Button onClick={handleSearch} disabled={isSearching || !searchCode.trim()} className="w-full">
              {isSearching ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Searching...
                </>
              ) : (
                <>
                  <Search className="h-4 w-4 mr-2" />
                  Search Profile
                </>
              )}
            </Button>
          </div>

          <div className="mt-8 p-4 bg-gray-50 rounded-lg">
            <h3 className="font-medium mb-2">How it works:</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Each student has a unique profile code</li>
              <li>• Enter the code to view their profile</li>
              <li>• Connect with students in your university</li>
            </ul>
          </div>
        </Card>
      </div>
    </main>
  )
}
