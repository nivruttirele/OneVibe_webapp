import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export default function Home() {
  return (
    <main className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <Image src="/clean-logo.png" alt="OneVibe Logo" width={200} height={100} className="object-contain" />
          </div>
          <h1 className="text-3xl font-bold mb-2">OneVibe</h1>
          <p className="text-gray-600">Discover and connect with students through their profiles</p>
        </div>

        <div className="space-y-4">
          <Link href="/login">
            <Button variant="default" className="w-full">
              Log In
            </Button>
          </Link>
          <Link href="/register">
            <Button variant="outline" className="w-full bg-transparent">
              Create Account
            </Button>
          </Link>
        </div>
      </div>
    </main>
  )
}
