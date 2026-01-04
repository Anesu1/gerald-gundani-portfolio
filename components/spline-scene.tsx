"use client"

import dynamic from "next/dynamic"
import { Suspense, useState } from "react"

const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
})

interface SplineSceneProps {
  sceneUrl: string
  className?: string
  fallbackImage?: string
}

function SplineSceneContent({ sceneUrl, className = "", fallbackImage }: SplineSceneProps) {
  const [hasError, setHasError] = useState(false)

  if (hasError && fallbackImage) {
    return (
      <div className={className}>
        <img src={fallbackImage || "/placeholder.svg"} alt="3D Scene Fallback" className="w-full h-full object-cover" />
      </div>
    )
  }

  return (
    <div className={className}>
      <Spline
        scene={sceneUrl}
        onError={() => {
          console.log("[v0] Spline scene failed to load, using fallback image")
          setHasError(true)
        }}
      />
    </div>
  )
}

export function SplineScene({ sceneUrl, className = "", fallbackImage }: SplineSceneProps) {
  return (
    <Suspense
      fallback={
        <div className={`flex items-center justify-center ${className}`}>
          <div className="animate-pulse text-muted-foreground">Loading 3D Scene...</div>
        </div>
      }
    >
      <SplineSceneContent sceneUrl={sceneUrl} className={className} fallbackImage={fallbackImage} />
    </Suspense>
  )
}
