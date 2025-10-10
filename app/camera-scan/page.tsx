'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function CameraScanPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const router = useRouter();

  // Initialize camera on mount
  useEffect(() => {
    startCamera();
    return () => {
      // Cleanup: stop camera stream on unmount
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err: any) {
      setError('Failed to access camera: ' + err.message);
    }
  };

  const captureImage = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');

    if (!context) return;

    // Set canvas dimensions to match video
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // Draw current video frame to canvas
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Convert canvas to base64 image
    const imageData = canvas.toDataURL('image/jpeg', 0.8);
    setCapturedImage(imageData);

    // Process the captured image
    processImage(imageData);
  };

  const processImage = async (imageData: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/camera-scan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ image: imageData }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to process image');
      }

      setResult(data);

      // If profile has a profile_url, redirect to it
      if (data.profile?.profile_url) {
        setTimeout(() => {
          router.push(data.profile.profile_url);
        }, 2000);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const resetScan = () => {
    setCapturedImage(null);
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center">Scan Grid Pattern</h1>

        {/* Camera Preview */}
        {!capturedImage && (
          <div className="relative mb-4">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full rounded-lg bg-black"
            />
            <canvas ref={canvasRef} className="hidden" />
          </div>
        )}

        {/* Captured Image Preview */}
        {capturedImage && (
          <div className="mb-4">
            <img
              src={capturedImage}
              alt="Captured grid"
              className="w-full rounded-lg"
            />
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-4 mb-6">
          {!capturedImage ? (
            <button
              onClick={captureImage}
              disabled={isLoading || !stream}
              className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white font-semibold py-3 px-6 rounded-lg transition"
            >
              Capture Grid
            </button>
          ) : (
            <button
              onClick={resetScan}
              disabled={isLoading}
              className="flex-1 bg-gray-600 hover:bg-gray-700 disabled:bg-gray-500 text-white font-semibold py-3 px-6 rounded-lg transition"
            >
              Scan Again
            </button>
          )}
        </div>

        {/* Loading Indicator */}
        {isLoading && (
          <div className="text-center mb-4">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-white mb-2"></div>
            <p className="text-lg">Processing grid pattern...</p>
          </div>
        )}

        {/* Error Display */}
        {error && (
          <div className="bg-red-600 text-white p-4 rounded-lg mb-4">
            <p className="font-semibold">Error:</p>
            <p>{error}</p>
          </div>
        )}

        {/* Result Display */}
        {result && (
          <div className="bg-gray-800 p-6 rounded-lg">
            <h2 className="text-2xl font-bold mb-4">Profile Found!</h2>
            <div className="space-y-2">
              <p>
                <span className="font-semibold">Binary Pattern:</span> {result.bitstring}
              </p>
              <p>
                <span className="font-semibold">Grid ID:</span> {result.gridId}
              </p>
              {result.profile && (
                <div className="mt-4 pt-4 border-t border-gray-700">
                  <h3 className="text-xl font-semibold mb-2">User Profile:</h3>
                  <pre className="bg-gray-900 p-4 rounded overflow-auto">
                    {JSON.stringify(result.profile, null, 2)}
                  </pre>
                  {result.profile.profile_url && (
                    <p className="mt-4 text-sm text-gray-400">
                      Redirecting to profile...
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Instructions */}
        <div className="mt-8 text-sm text-gray-400">
          <h3 className="font-semibold mb-2">Instructions:</h3>
          <ol className="list-decimal list-inside space-y-1">
            <li>Point your camera at a 4x4 grid pattern</li>
            <li>Ensure the grid is clearly visible and well-lit</li>
            <li>Click "Capture Grid" to scan</li>
            <li>The system will decode the pattern and find the matching profile</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
