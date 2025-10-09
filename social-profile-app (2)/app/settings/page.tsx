"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { LogOut, Save } from "lucide-react"
import { useRouter } from "next/navigation"
import NavBar from "@/components/nav-bar"
import { useAuth } from "@/hooks/use-auth"

export default function SettingsPage() {
  const { user, isLoading, logout } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  const handleLogout = async () => {
    await logout()
    router.push("/login")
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

      <div className="container mx-auto px-4 py-6">
        <Card className="p-6">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold">Settings</h1>
            <p className="text-muted-foreground">Manage your profile and preferences</p>
          </div>

          <div className="space-y-6">
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Profile Information</h2>

              <div className="space-y-2">
                <Label htmlFor="name">Display Name</Label>
                <Input id="name" defaultValue={user.name} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea id="bio" defaultValue="Photographer and designer based in New York" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input id="location" defaultValue="New York, NY" />
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Social Links</h2>

              <div className="space-y-2">
                <Label htmlFor="instagram">Instagram</Label>
                <Input id="instagram" defaultValue="@username" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="linkedin">LinkedIn</Label>
                <Input id="linkedin" defaultValue="username" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="snapchat">Snapchat</Label>
                <Input id="snapchat" defaultValue="username" />
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Privacy Settings</h2>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="profile-visibility">Profile Visibility</Label>
                  <p className="text-sm text-muted-foreground">Make your profile visible to others</p>
                </div>
                <Switch id="profile-visibility" defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="message-privacy">Message Privacy</Label>
                  <p className="text-sm text-muted-foreground">Only allow messages from connections</p>
                </div>
                <Switch id="message-privacy" />
              </div>
            </div>

            <div className="flex justify-end">
              <Button className="flex items-center gap-2">
                <Save className="h-4 w-4" />
                Save Changes
              </Button>
            </div>

            <div className="pt-6 border-t">
              <Button variant="destructive" className="w-full flex items-center gap-2" onClick={handleLogout}>
                <LogOut className="h-4 w-4" />
                Log Out
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </main>
  )
}
