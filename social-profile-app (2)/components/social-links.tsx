import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Instagram, Linkedin, AtSign, SnailIcon as Snapchat } from "lucide-react"

export default function SocialLinks() {
  const socialLinks = [
    {
      name: "Instagram",
      username: "@janedoe",
      icon: <Instagram className="h-5 w-5" />,
      color: "bg-pink-100 text-pink-500 dark:bg-pink-900/20 dark:text-pink-400",
    },
    {
      name: "LinkedIn",
      username: "jane-doe",
      icon: <Linkedin className="h-5 w-5" />,
      color: "bg-blue-100 text-blue-500 dark:bg-blue-900/20 dark:text-blue-400",
    },
    {
      name: "Snapchat",
      username: "janedoe22",
      icon: <Snapchat className="h-5 w-5" />,
      color: "bg-yellow-100 text-yellow-500 dark:bg-yellow-900/20 dark:text-yellow-400",
    },
    {
      name: "Email",
      username: "jane@example.com",
      icon: <AtSign className="h-5 w-5" />,
      color: "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400",
    },
  ]

  return (
    <div className="space-y-3">
      <h2 className="text-lg font-medium">Connect with me</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {socialLinks.map((link) => (
          <Card key={link.name} className="p-3 flex items-center gap-3">
            <div className={`p-2 rounded-full ${link.color}`}>{link.icon}</div>
            <div className="flex-grow">
              <div className="text-sm font-medium">{link.name}</div>
              <div className="text-xs text-muted-foreground">{link.username}</div>
            </div>
            <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Visit {link.name}</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mx-auto"
              >
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </Button>
          </Card>
        ))}
      </div>
    </div>
  )
}
