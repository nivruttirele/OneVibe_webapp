"use client"

import { useRef, useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Camera, RotateCw, ImageIcon, Check, X } from "lucide-react"

export default function CameraComponent() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [stream, setStream] = useState<MediaStream | null>(null)
  const [capturedImage, setCapturedImage] = useState<string | null>(null)
  const [cameraPermission, setCameraPermission] = useState<boolean | null>(null)
  const [isFrontCamera, setIsFrontCamera] = useState(true)

  useEffect(() => {
    const startCamera = async () => {
      try {
        if (stream) {
          stream.getTracks().forEach((track) => track.stop())
        }

        const constraints = {
          video: {
            facingMode: isFrontCamera ? "user" : "environment",
          },
          audio: false,
        }

        const mediaStream = await navigator.mediaDevices.getUserMedia(constraints)

        setStream(mediaStream)
        setCameraPermission(true)

        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream
        }
      } catch (error) {
        console.error("Error accessing camera:", error)
        setCameraPermission(false)
      }
    }

    startCamera()

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop())
      }
    }
  }, [isFrontCamera])

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current
      const canvas = canvasRef.current

      canvas.width = video.videoWidth
      canvas.height = video.videoHeight

      const context = canvas.getContext("2d")
      if (context) {
        context.drawImage(video, 0, 0, canvas.width, canvas.height)
        const imageDataUrl = canvas.toDataURL("image/png")
        setCapturedImage(imageDataUrl)
      }
    }
  }

  const retakePhoto = () => {
    setCapturedImage(null)
  }

  const switchCamera = () => {
    setIsFrontCamera(!isFrontCamera)
  }

  const savePhoto = () => {
    // Here you would typically upload the photo to your server
    // For now, we'll just show an alert
    alert("Photo saved to your profile!")
    setCapturedImage(null)
  }

  if (cameraPermission === false) {
    return (
      <div className="p-6 text-center border rounded-lg">
        <div className="text-red-500 mb-4">
          <X className="mx-auto h-12 w-12" />
        </div>
        <h3 className="text-lg font-medium">Camera Access Denied</h3>
        <p className="text-muted-foreground mt-2">
          Please allow camera access in your browser settings to use this feature.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="relative aspect-[4/3] bg-black rounded-lg overflow-hidden">
        {!capturedImage ? (
          <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
        ) : (
          <img src={capturedImage || "/placeholder.svg"} alt="Captured" className="w-full h-full object-cover" />
        )}
      </div>

      <canvas ref={canvasRef} className="hidden" />

      <div className="flex justify-center gap-4">
        {!capturedImage ? (
          <>
            <Button variant="outline" onClick={switchCamera} className="flex items-center gap-2">
              <RotateCw className="h-4 w-4" />
              Switch
            </Button>
            <Button onClick={capturePhoto} className="flex items-center gap-2">
              <Camera className="h-4 w-4" />
              Capture
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <ImageIcon className="h-4 w-4" />
              Gallery
            </Button>
          </>
        ) : (
          <>
            <Button variant="outline" onClick={retakePhoto} className="flex items-center gap-2">
              <X className="h-4 w-4" />
              Retake
            </Button>
            <Button onClick={savePhoto} className="flex items-center gap-2">
              <Check className="h-4 w-4" />
              Save to Profile
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
