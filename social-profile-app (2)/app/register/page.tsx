"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"
import { Eye, EyeOff, Upload, Plus, X, Instagram, Camera, Linkedin, Globe, Mail, Music } from "lucide-react"

const DEGREES = [
  "Computer Science",
  "Business Administration",
  "Engineering",
  "Psychology",
  "Biology",
  "Economics",
  "English Literature",
  "Mathematics",
  "Physics",
  "Chemistry",
  "Art & Design",
  "Medicine",
  "Law",
  "Education",
  "Other",
]

const INTERESTS = [
  "Technology",
  "Sports",
  "Music",
  "Art & Design",
  "Travel",
  "Reading",
  "Photography",
  "Cooking",
  "Gaming",
  "Fitness",
  "Movies & TV",
  "Fashion",
  "Science",
  "Politics",
  "Environment",
]

export default function RegisterPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [degree, setDegree] = useState("")
  const [university, setUniversity] = useState("")
  const [customClubs, setCustomClubs] = useState<string[]>([])
  const [newClub, setNewClub] = useState("")
  const [interests, setInterests] = useState<string[]>([])
  const [bio, setBio] = useState("")
  const [logo, setLogo] = useState<File | null>(null)
  const [logoPreview, setLogoPreview] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [socialLinks, setSocialLinks] = useState({
    instagram: "",
    snapchat: "",
    tiktok: "",
    email: "",
    linkedin: "",
    website: "",
  })

  const router = useRouter()
  const { register } = useAuth()

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setLogo(file)
      const reader = new FileReader()
      reader.onload = (e) => {
        setLogoPreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const addCustomClub = () => {
    if (newClub.trim() && !customClubs.includes(newClub.trim())) {
      setCustomClubs([...customClubs, newClub.trim()])
      setNewClub("")
    }
  }

  const removeCustomClub = (club: string) => {
    setCustomClubs(customClubs.filter((c) => c !== club))
  }

  const handleInterestToggle = (interest: string) => {
    setInterests((prev) => (prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest]))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      if (!name || !email || !password || !degree || !university) {
        throw new Error("Please fill in all required fields")
      }

      if (password !== confirmPassword) {
        throw new Error("Passwords do not match")
      }

      if (password.length < 8) {
        throw new Error("Password must be at least 8 characters")
      }

      if (!logo) {
        throw new Error("Please upload your profile picture")
      }

      await register(name, email, password, logo, degree, university, customClubs, interests, bio, socialLinks)
      router.push("/profile")
    } catch (err: any) {
      setError(err.message || "Failed to create account")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
      <Card className="w-full max-w-md p-6 max-h-[90vh] overflow-y-auto">
        <div className="text-center mb-6">
          <div className="flex justify-center mb-3">
            <Image src="/clean-logo.png" alt="OneVibe Logo" width={120} height={60} className="object-contain" />
          </div>
          <h2 className="text-xl font-bold mb-4">OneVibe</h2>
          <h1 className="text-2xl font-bold">Create Your Profile</h1>
          <p className="text-sm text-muted-foreground mt-2">Join the student community</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="p-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-md">{error}</div>}

          <div className="space-y-2">
            <Label htmlFor="name">Full Name *</Label>
            <Input id="name" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              type="email"
              placeholder="name@university.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="university">University *</Label>
            <Input
              id="university"
              placeholder="Your University Name"
              value={university}
              onChange={(e) => setUniversity(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="degree">Field of Study *</Label>
            <Select value={degree} onValueChange={setDegree} required>
              <SelectTrigger>
                <SelectValue placeholder="Select your field of study" />
              </SelectTrigger>
              <SelectContent>
                {DEGREES.map((deg) => (
                  <SelectItem key={deg} value={deg}>
                    {deg}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>University Clubs & Activities</Label>
            <div className="space-y-2">
              <div className="flex gap-2">
                <Input
                  placeholder="Add a club or activity..."
                  value={newClub}
                  onChange={(e) => setNewClub(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addCustomClub())}
                />
                <Button type="button" onClick={addCustomClub} size="sm" variant="outline">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              {customClubs.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {customClubs.map((club) => (
                    <div key={club} className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded text-sm">
                      <span>{club}</span>
                      <button type="button" onClick={() => removeCustomClub(club)} className="text-red-500">
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Interests</Label>
            <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto border rounded p-2">
              {INTERESTS.map((interest) => (
                <label key={interest} className="flex items-center space-x-2 text-sm">
                  <input
                    type="checkbox"
                    checked={interests.includes(interest)}
                    onChange={() => handleInterestToggle(interest)}
                    className="rounded"
                  />
                  <span>{interest}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="bio">About Me</Label>
            <Textarea
              id="bio"
              placeholder="Tell others about yourself..."
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label>Personal Social Media (Optional)</Label>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Instagram className="h-4 w-4 text-pink-500" />
                <Input
                  placeholder="Instagram username (without @)"
                  value={socialLinks.instagram}
                  onChange={(e) => setSocialLinks((prev) => ({ ...prev, instagram: e.target.value }))}
                />
              </div>
              <div className="flex items-center space-x-2">
                <Camera className="h-4 w-4 text-yellow-500" />
                <Input
                  placeholder="Snapchat username"
                  value={socialLinks.snapchat}
                  onChange={(e) => setSocialLinks((prev) => ({ ...prev, snapchat: e.target.value }))}
                />
              </div>
              <div className="flex items-center space-x-2">
                <Music className="h-4 w-4 text-black" />
                <Input
                  placeholder="TikTok username (without @)"
                  value={socialLinks.tiktok}
                  onChange={(e) => setSocialLinks((prev) => ({ ...prev, tiktok: e.target.value }))}
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Professional Links (Optional)</Label>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-gray-500" />
                <Input
                  placeholder="Contact email (if different from login)"
                  value={socialLinks.email}
                  onChange={(e) => setSocialLinks((prev) => ({ ...prev, email: e.target.value }))}
                />
              </div>
              <div className="flex items-center space-x-2">
                <Linkedin className="h-4 w-4 text-blue-500" />
                <Input
                  placeholder="LinkedIn profile name"
                  value={socialLinks.linkedin}
                  onChange={(e) => setSocialLinks((prev) => ({ ...prev, linkedin: e.target.value }))}
                />
              </div>
              <div className="flex items-center space-x-2">
                <Globe className="h-4 w-4 text-green-500" />
                <Input
                  placeholder="Personal website URL"
                  value={socialLinks.website}
                  onChange={(e) => setSocialLinks((prev) => ({ ...prev, website: e.target.value }))}
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="logo">Profile Picture *</Label>
            <div className="flex items-center space-x-4">
              <div className="flex-1">
                <Input id="logo" type="file" accept="image/*" onChange={handleLogoChange} className="hidden" required />
                <Label
                  htmlFor="logo"
                  className="flex items-center justify-center w-full h-10 px-3 py-2 text-sm border border-input bg-background hover:bg-accent hover:text-accent-foreground cursor-pointer rounded-md"
                >
                  <Upload className="w-4 h-4 mr-2" />
                  {logo ? logo.name : "Choose profile picture"}
                </Label>
              </div>
              {logoPreview && (
                <div className="w-12 h-12 border rounded-md overflow-hidden">
                  <Image
                    src={logoPreview || "/placeholder.svg"}
                    alt="Profile preview"
                    width={48}
                    height={48}
                    className="object-cover"
                  />
                </div>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password *</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            <p className="text-xs text-muted-foreground">Must be at least 8 characters</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm Password *</Label>
            <Input
              id="confirmPassword"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Creating account..." : "Create account"}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-600 hover:underline">
            Log in
          </Link>
        </div>
      </Card>
    </main>
  )
}
