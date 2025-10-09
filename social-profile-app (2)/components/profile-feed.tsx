"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Plus, Edit2, ImageIcon, Save, Trash2 } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

const PROMPT_OPTIONS = [
  "A life goal of mine",
  "My favorite way to spend a weekend",
  "I geek out on",
  "My most controversial opinion",
  "A skill I want to learn",
  "The best advice I've ever received",
  "My biggest fear is",
  "I'm weirdly attracted to",
  "My simple pleasures",
  "I want someone who",
  "The way to win me over is",
  "I'm looking for",
  "My love language is",
  "A perfect day for me would be",
  "I'm passionate about",
]

interface Post {
  id: number
  type: "photo" | "prompt"
  src?: string
  caption?: string
  question?: string
  answer?: string
}

export default function ProfileFeed() {
  const [posts, setPosts] = useState<Post[]>([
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
      answer: "Space facts and new discoveries in technology! From Mars missions to quantum computing breakthroughs, I can talk about this stuff for hours.",
    },
    {
      id: 5,
      type: "photo",
      src: "/profile-photos/photo2.jpg",
      caption: "Dinner at this amazing place with incredible art! 🎨 The atmosphere was perfect.",
    },
    {
      id: 6,
      type: "photo",
      src: "/profile-photos/photo4.jpg",
      caption: "Birthday celebrations! 🎂 Another year older and grateful for all the amazing people in my life.",
    },
  ])

  const [isEditMode, setIsEditMode] = useState(false)
  const [editingPost, setEditingPost] = useState<Post | null>(null)
  const [isAddingPost, setIsAddingPost] = useState(false)
  const [newPostType, setNewPostType] = useState<"photo" | "prompt" | "">("")
  const [newPostData, setNewPostData] = useState({
    caption: "",
    question: "",
    answer: "",
    image: null as File | null,
    imagePreview: "",
  })

  const photoPostsCount = posts.filter((post) => post.type === "photo").length
  const promptPostsCount = posts.filter((post) => post.type === "prompt").length
  const canAddPhoto = photoPostsCount < 4
  const canAddPrompt = promptPostsCount < 2

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setNewPostData((prev) => ({ ...prev, image: file }))
      const reader = new FileReader()
      reader.onload = (e) => {
        setNewPostData((prev) => ({ ...prev, imagePreview: e.target?.result as string }))
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAddPost = () => {
    if (newPostType === "photo" && newPostData.image) {
      const newPost: Post = {
        id: Date.now(),
        type: "photo",
        src: newPostData.imagePreview,
        caption: newPostData.caption,
      }
      setPosts((prev) => [...prev, newPost])
    } else if (newPostType === "prompt" && newPostData.question && newPostData.answer) {
      const newPost: Post = {
        id: Date.now(),
        type: "prompt",
        question: newPostData.question,
        answer: newPostData.answer,
      }
      setPosts((prev) => [...prev, newPost])
    }

    // Reset form
    setNewPostData({
      caption: "",
      question: "",
      answer: "",
      image: null,
      imagePreview: "",
    })
    setNewPostType("")
    setIsAddingPost(false)
  }

  const handleEditPost = (post: Post) => {
    setEditingPost({ ...post })
  }

  const handleSaveEdit = () => {
    if (editingPost) {
      setPosts((prev) => prev.map((post) => (post.id === editingPost.id ? editingPost : post)))
      setEditingPost(null)
    }
  }

  const handleDeletePost = (postId: number) => {
    setPosts((prev) => prev.filter((post) => post.id !== postId))
    setEditingPost(null)
  }

  const renderContent = () => {
    const content = []

    posts.forEach((post, index) => {
      if (post.type === "photo") {
        content.push(
          <Card key={`post-${post.id}`} className="p-4 border border-gray-200 shadow-sm relative group">
            {isEditMode && (
              <Button
                variant="outline"
                size="sm"
                className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity bg-white"
                onClick={() => handleEditPost(post)}
              >
                <Edit2 className="h-4 w-4" />
              </Button>
            )}

            {/* Photo */}
            <div className="relative aspect-square overflow-hidden rounded-lg mb-3">
              <Image src={post.src || "/placeholder.svg"} alt={`Post ${post.id}`} fill className="object-cover" />
            </div>

            {/* Caption */}
            {post.caption && (
              <div className="pt-2 border-t border-gray-100">
                <p className="text-sm leading-relaxed">{post.caption}</p>
              </div>
            )}
          </Card>,
        )
      } else if (post.type === "prompt") {
        content.push(
          <Card key={`prompt-${post.id}`} className="p-4 border border-gray-200 shadow-sm relative group">
            {isEditMode && (
              <Button
                variant="outline"
                size="sm"
                className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity bg-white"
                onClick={() => handleEditPost(post)}
              >
                <Edit2 className="h-4 w-4" />
              </Button>
            )}

            {/* Question */}
            <div className="mb-3">
              <h3 className="font-semibold text-gray-800 text-sm mb-2 leading-relaxed">{post.question}</h3>
            </div>

            {/* Answer */}
            <div className="pt-2 border-t border-gray-100">
              <p className="text-sm text-gray-700 leading-relaxed">{post.answer}</p>
            </div>
          </Card>,
        )
      }
    })

    return content
  }

  return (
    <div className="space-y-0">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-medium">My Posts ({posts.length}/6)</h2>
        <Button
          variant="outline"
          size="sm"
          className="flex items-center gap-1 bg-transparent"
          onClick={() => setIsEditMode(!isEditMode)}
        >
          <Edit2 className="h-4 w-4" />
          {isEditMode ? "Done" : "Edit"}
        </Button>
      </div>

      {/* Posts Container with Equal Spacing */}
      <div className="space-y-6">{renderContent()}</div>

      {/* Add New Post Section */}
      {isEditMode && posts.length < 6 && (
        <div className="mt-6">
          <Card className="p-6 border-2 border-dashed border-gray-300 bg-gray-50/50">
            <div className="text-center">
              <Plus className="h-10 w-10 text-gray-400 mx-auto mb-3" />
              <h3 className="font-medium text-gray-700 mb-2">Add New Post</h3>
              <p className="text-sm text-gray-600 mb-4">Share a photo or respond to a prompt</p>
              <div className="flex gap-3 justify-center">
                {canAddPhoto && (
                  <Dialog open={isAddingPost && newPostType === "photo"} onOpenChange={setIsAddingPost}>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        className="flex items-center gap-2 bg-transparent"
                        onClick={() => {
                          setNewPostType("photo")
                          setIsAddingPost(true)
                        }}
                      >
                        <ImageIcon className="h-4 w-4" />
                        Photo ({photoPostsCount}/4)
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add Photo Post</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label>Upload Photo</Label>
                          <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                            <Input
                              type="file"
                              accept="image/*"
                              onChange={handleImageUpload}
                              className="hidden"
                              id="photo-upload"
                            />
                            <Label htmlFor="photo-upload" className="cursor-pointer">
                              <div className="flex flex-col items-center space-y-2">
                                <ImageIcon className="h-8 w-8 text-gray-400" />
                                <p className="text-sm text-gray-600">Click to upload photo</p>
                              </div>
                            </Label>
                          </div>
                          {newPostData.imagePreview && (
                            <div className="mt-2">
                              <Image
                                src={newPostData.imagePreview || "/placeholder.svg"}
                                alt="Preview"
                                width={200}
                                height={200}
                                className="object-cover rounded-lg mx-auto"
                              />
                            </div>
                          )}
                        </div>
                        <div className="space-y-2">
                          <Label>Caption</Label>
                          <Textarea
                            placeholder="Write a caption..."
                            value={newPostData.caption}
                            onChange={(e) => setNewPostData((prev) => ({ ...prev, caption: e.target.value }))}
                            rows={3}
                          />
                        </div>
                        <div className="flex gap-2">
                          <Button onClick={handleAddPost} disabled={!newPostData.image}>
                            Add Post
                          </Button>
                          <Button variant="outline" onClick={() => setIsAddingPost(false)}>
                            Cancel
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                )}

                {canAddPrompt && (
                  <Dialog open={isAddingPost && newPostType === "prompt"} onOpenChange={setIsAddingPost}>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        className="flex items-center gap-2 bg-transparent"
                        onClick={() => {
                          setNewPostType("prompt")
                          setIsAddingPost(true)
                        }}
                      >
                        <Edit2 className="h-4 w-4" />
                        Prompt ({promptPostsCount}/2)
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add Prompt Response</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label>Choose a Prompt</Label>
                          <Select
                            value={newPostData.question}
                            onValueChange={(value) => setNewPostData((prev) => ({ ...prev, question: value }))}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select a prompt..." />
                            </SelectTrigger>
                            <SelectContent>
                              {PROMPT_OPTIONS.filter((option) => !posts.some((post) => post.question === option)).map(
                                (option) => (
                                  <SelectItem key={option} value={option}>
                                    {option}
                                  </SelectItem>
                                ),
                              )}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label>Your Response</Label>
                          <Textarea
                            placeholder="Share your thoughts..."
                            value={newPostData.answer}
                            onChange={(e) => setNewPostData((prev) => ({ ...prev, answer: e.target.value }))}
                            rows={4}
                          />
                        </div>
                        <div className="flex gap-2">
                          <Button
                            onClick={handleAddPost}
                            disabled={!newPostData.question || !newPostData.answer.trim()}
                          >
                            Add Post
                          </Button>
                          <Button variant="outline" onClick={() => setIsAddingPost(false)}>
                            Cancel
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                )}
              </div>
              {!canAddPhoto && !canAddPrompt && (
                <p className="text-xs text-gray-500 mt-3">Maximum posts reached (4 photos, 2 prompts)</p>
              )}
            </div>
          </Card>
        </div>
      )}

      {/* Edit Post Dialog */}
      {editingPost && (
        <Dialog open={!!editingPost} onOpenChange={() => setEditingPost(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit {editingPost.type === "photo" ? "Photo" : "Prompt"}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              {editingPost.type === "photo" ? (
                <>
                  <div className="space-y-2">
                    <Label>Current Photo</Label>
                    <div className="relative">
                      <Image
                        src={editingPost.src || "/placeholder.svg"}
                        alt="Current photo"
                        width={200}
                        height={200}
                        className="object-cover rounded-lg mx-auto"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Replace Photo (Optional)</Label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                      <Input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0]
                          if (file) {
                            const reader = new FileReader()
                            reader.onload = (e) => {
                              setEditingPost((prev) => prev && { ...prev, src: e.target?.result as string })
                            }
                            reader.readAsDataURL(file)
                          }
                        }}
                        className="hidden"
                        id="edit-photo-upload"
                      />
                      <Label htmlFor="edit-photo-upload" className="cursor-pointer">
                        <div className="flex flex-col items-center space-y-2">
                          <ImageIcon className="h-8 w-8 text-gray-400" />
                          <p className="text-sm text-gray-600">Click to replace photo</p>
                        </div>
                      </Label>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Caption</Label>
                    <Textarea
                      value={editingPost.caption || ""}
                      onChange={(e) => setEditingPost((prev) => prev && { ...prev, caption: e.target.value })}
                      rows={3}
                    />
                  </div>
                </>
              ) : (
                <>
                  <div className="space-y-2">
                    <Label>Prompt</Label>
                    <Select
                      value={editingPost.question || ""}
                      onValueChange={(value) => setEditingPost((prev) => prev && { ...prev, question: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {PROMPT_OPTIONS.map((option) => (
                          <SelectItem key={option} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Your Response</Label>
                    <Textarea
                      value={editingPost.answer || ""}
                      onChange={(e) => setEditingPost((prev) => prev && { ...prev, answer: e.target.value })}
                      rows={4}
                    />
                  </div>
                </>
              )}
              <div className="flex gap-2">
                <Button onClick={handleSaveEdit}>
                  <Save className="h-4 w-4 mr-2" />
                  Save Changes
                </Button>
                <Button variant="destructive" onClick={() => handleDeletePost(editingPost.id)}>
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </Button>
                <Button variant="outline" onClick={() => setEditingPost(null)}>
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
