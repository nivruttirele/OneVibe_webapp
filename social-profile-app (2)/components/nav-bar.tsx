import Link from "next/link"
import Image from "next/image"
import { Camera, User, MessageCircle, Search } from "lucide-react"

export default function NavBar() {
  return (
    <>
      {/* Top Navigation */}
      <div className="fixed inset-x-0 top-0 z-50 border-b bg-white">
        <div className="max-w-md mx-auto flex h-14 items-center justify-center px-4">
          <div className="flex flex-col items-center">
            <Image
              src="/clean-logo.png"
              alt="OneVibe Logo"
              width={60}
              height={30}
              className="object-contain"
              style={{
                filter: "invert(1)", // This will make the black logo white if needed
              }}
            />
            <span className="text-xs font-bold -mt-1">OneVibe</span>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="flex justify-around border-t bg-white fixed bottom-0 left-0 right-0 z-50 h-14 max-w-md mx-auto">
        <Link href="/profile" className="flex flex-col items-center justify-center w-full">
          <User className="h-5 w-5" />
          <span className="text-xs">Profile</span>
        </Link>
        <Link href="/search" className="flex flex-col items-center justify-center w-full">
          <Search className="h-5 w-5" />
          <span className="text-xs">Search</span>
        </Link>
        <Link href="/camera" className="flex flex-col items-center justify-center w-full">
          <Camera className="h-5 w-5" />
          <span className="text-xs">Camera</span>
        </Link>
        <Link href="/chat" className="flex flex-col items-center justify-center w-full">
          <MessageCircle className="h-5 w-5" />
          <span className="text-xs">Chat</span>
        </Link>
      </nav>
    </>
  )
}
