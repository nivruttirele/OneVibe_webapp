"use client"

import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import NavBar from "@/components/nav-bar"
import { Camera, RotateCw, QrCode, AlertTriangle } from "lucide-react"

function dataUrlFromCanvas(canvas: HTMLCanvasElement): string {
  return canvas.toDataURL("image/png")
}

export default function CameraScanPage() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [stream, setStream] = useState<MediaStream | null>(null)
  const [permission, setPermission] = useState<"unknown" | "granted" | "denied">("unknown")
  const [isRear, setIsRear] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState<string | null>(null)

  const router = useRouter()

  // Initialize camera
  useEffect(() => {
    let stopped = false

    const start = async () => {
      try {
        if (stream) {
          stream.getTracks().forEach((t) => t.stop())
        }

        const constraints: MediaStreamConstraints = {
          video: { facingMode: isRear ? { ideal: "environment" } : { ideal: "user" } },
          audio: false,
        }
        const s = await navigator.mediaDevices.getUserMedia(constraints)
        if (stopped) return
        setStream(s)
        setPermission("granted")
        if (videoRef.current) {
          videoRef.current.srcObject = s
        }
      } catch (e) {
        setPermission("denied")
        setError("Camera access denied. Please enable camera permissions.")
      }
    }

    void start()
    return () => {
      stopped = true
      if (stream) stream.getTracks().forEach((t) => t.stop())
    }
  }, [isRear])

  const capture = async () => {
    setError(null)
    setIsLoading(true)
    setProgress(10)
    try {
      const video = videoRef.current
      const canvas = canvasRef.current
      if (!video || !canvas) throw new Error("Camera not ready")

      // Fit video frame on canvas at its intrinsic size
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      const ctx = canvas.getContext("2d")
      if (!ctx) throw new Error("Canvas context unavailable")

      ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
      setProgress(30)

      const imageDataUrl = dataUrlFromCanvas(canvas)
      setProgress(50)

      const res = await fetch("/api/camera-scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageDataUrl }),
      })
      setProgress(75)

      if (!res.ok) {
        const detail = await res.json().catch(() => ({}))
        throw new Error(detail?.error || "Scan failed")
      }

      const data: { keyBinary: string; keyInt: number; profile?: any } = await res.json()
      setProgress(90)

      if (data?.profile?.id) {
        setProgress(100)
        router.push(`/profile/${data.profile.id}`)
        return
      }

      // Fallback: show decoded key on screen
      setProgress(100)
      alert(`Decoded key: ${data.keyBinary} (int ${data.keyInt})\nNo matching profile found.`)
    } catch (e: any) {
      setError(e?.message || "Unexpected error during scan")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-white pt-14 pb-14">
      <NavBar />

      <div className="max-w-md mx-auto px-4 py-6">
        <Card className="p-4 space-y-4">
          <div className="text-center">
            <QrCode className="h-12 w-12 mx-auto text-gray-400" />
            <h1 className="text-xl font-bold mt-2">Scan 4x4 Grid</h1>
            <p className="text-sm text-gray-500">Point your camera at the 4x4 pattern</p>
          </div>

          {permission === "denied" && (
            <div className="flex items-center gap-2 text-amber-600 bg-amber-50 border border-amber-200 p-3 rounded-md">
              <AlertTriangle className="h-4 w-4" />
              <span className="text-sm">Camera permission is required to scan.</span>
            </div>
          )}

          <div className="relative aspect-[4/3] bg-black rounded-lg overflow-hidden">
            <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
            {/* Optional overlay grid */}
            <div className="pointer-events-none absolute inset-0 grid grid-cols-4 grid-rows-4">
              {Array.from({ length: 16 }).map((_, i) => (
                <div key={i} className="border border-white/20" />
              ))}
            </div>
          </div>

          <canvas ref={canvasRef} className="hidden" />

          {isLoading && (
            <div className="space-y-2">
              <Progress value={progress} />
              <p className="text-xs text-gray-500 text-center">Processing…</p>
            </div>
          )}

          {error && <p className="text-sm text-red-600 text-center">{error}</p>}

          <div className="flex justify-center gap-3">
            <Button variant="outline" onClick={() => setIsRear((v) => !v)} className="flex items-center gap-2">
              <RotateCw className="h-4 w-4" />
              Switch
            </Button>
            <Button onClick={capture} disabled={permission !== "granted" || isLoading} className="flex items-center gap-2">
              <Camera className="h-4 w-4" />
              {isLoading ? "Scanning…" : "Scan"}
            </Button>
          </div>
        </Card>
      </div>
    </main>
  )
}
