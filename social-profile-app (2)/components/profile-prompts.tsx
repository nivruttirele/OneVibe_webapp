import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { PlusCircle, Edit2 } from "lucide-react"

export default function ProfilePrompts() {
  const prompts = [
    {
      id: 1,
      question: "A life goal of mine",
      answer: "To visit every continent and experience different cultures around the world.",
    },
    {
      id: 2,
      question: "My favorite way to spend a weekend",
      answer: "Hiking in nature, taking photographs, and ending the day with a good book and coffee.",
    },
    {
      id: 3,
      question: "I geek out on",
      answer: "Photography techniques, vintage cameras, and the history of visual storytelling.",
    },
    {
      id: 4,
      question: "My most controversial opinion",
      answer: "Pineapple absolutely belongs on pizza, and I will defend this position forever.",
    },
    {
      id: 5,
      question: "A skill I want to learn",
      answer: "Playing the piano. I've always been fascinated by how pianists can create such beautiful music.",
    },
  ]

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-medium">About Me</h2>
        <Button variant="outline" size="sm" className="flex items-center gap-1">
          <PlusCircle className="h-4 w-4" />
          Add Prompt
        </Button>
      </div>

      <div className="space-y-4">
        {prompts.map((prompt) => (
          <Card key={prompt.id} className="p-4 relative group">
            <Button
              variant="ghost"
              size="sm"
              className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 p-0"
            >
              <Edit2 className="h-4 w-4" />
              <span className="sr-only">Edit prompt</span>
            </Button>
            <h3 className="font-medium text-sm">{prompt.question}</h3>
            <p className="mt-2">{prompt.answer}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}
