"use client"

import { useState, useEffect } from "react"
import { X, Play, Pause, SkipBack, SkipForward, Volume2, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface SessionPlayerProps {
  session: {
    id: number
    title: string
    description: string
    duration: number
    category: string
    image: string
    instructor: string
  }
  onClose: () => void
  onComplete: () => void
}

export default function SessionPlayer({ session, onClose, onComplete }: SessionPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [isFavorite, setIsFavorite] = useState(false)
  const totalSeconds = session.duration * 60

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isPlaying && currentTime < totalSeconds) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= totalSeconds) {
            setIsPlaying(false)
            onComplete()
            return totalSeconds
          }
          return prev + 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isPlaying, currentTime, totalSeconds, onComplete])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const progress = (currentTime / totalSeconds) * 100

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-gradient-to-br from-background to-secondary/10 border-primary/20">
        <div className="relative h-64 overflow-hidden rounded-t-lg">
          <img src={session.image || "/placeholder.svg"} alt={session.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 text-white"
            onClick={onClose}
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-primary font-semibold mb-1">{session.category}</p>
              <h2 className="text-2xl font-bold text-foreground">{session.title}</h2>
              <p className="text-sm text-muted-foreground mt-1">with {session.instructor}</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsFavorite(!isFavorite)}
              className={isFavorite ? "text-accent" : "text-muted-foreground"}
            >
              <Heart className={`w-5 h-5 ${isFavorite ? "fill-current" : ""}`} />
            </Button>
          </div>

          <p className="text-sm text-muted-foreground mb-6">{session.description}</p>

          {/* Progress Bar */}
          <div className="mb-4">
            <div className="w-full h-2 bg-secondary/30 rounded-full overflow-hidden mb-2">
              <div
                className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(totalSeconds)}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <Button variant="ghost" size="icon" className="text-muted-foreground">
              <SkipBack className="w-5 h-5" />
            </Button>

            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full w-16 h-16"
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
            </Button>

            <Button variant="ghost" size="icon" className="text-muted-foreground">
              <SkipForward className="w-5 h-5" />
            </Button>
          </div>

          {/* Volume Control */}
          <div className="flex items-center gap-3 mb-6">
            <Volume2 className="w-4 h-4 text-muted-foreground" />
            <input
              type="range"
              min="0"
              max="100"
              defaultValue="70"
              className="flex-1 h-2 bg-secondary/30 rounded-full appearance-none cursor-pointer accent-primary"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1 border-border hover:bg-secondary/20 bg-transparent"
              onClick={onClose}
            >
              Close
            </Button>
            <Button
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
              onClick={() => {
                setCurrentTime(totalSeconds)
                setIsPlaying(false)
              }}
            >
              Complete
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
