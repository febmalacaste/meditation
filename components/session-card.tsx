"use client"

import { Play, Clock, User } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface SessionCardProps {
  session: {
    id: number
    title: string
    description: string
    duration: number
    category: string
    image: string
    instructor: string
    difficulty: string
  }
  onPlay: () => void
}

export default function SessionCard({ session, onPlay }: SessionCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow group cursor-pointer" onClick={onPlay}>
      {/* Image Container */}
      <div className="relative h-40 bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden">
        <img
          src={session.image || "/placeholder.svg"}
          alt={session.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
        <Button
          size="icon"
          className="absolute bottom-3 right-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full shadow-lg"
          onClick={(e) => {
            e.stopPropagation()
            onPlay()
          }}
        >
          <Play className="w-5 h-5 fill-current" />
        </Button>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-bold text-foreground text-lg flex-1">{session.title}</h3>
          <span className="text-xs font-semibold px-2 py-1 rounded-full bg-primary/10 text-primary whitespace-nowrap ml-2">
            {session.difficulty}
          </span>
        </div>

        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{session.description}</p>

        {/* Meta Info */}
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {session.duration} min
          </div>
          <div className="flex items-center gap-1">
            <User className="w-4 h-4" />
            {session.instructor}
          </div>
        </div>

        {/* Category Badge */}
        <div className="mt-3 pt-3 border-t border-border">
          <span className="text-xs px-2 py-1 rounded bg-secondary/50 text-foreground">{session.category}</span>
        </div>
      </div>
    </Card>
  )
}
