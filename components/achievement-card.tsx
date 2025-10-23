"use client"

import { Card } from "@/components/ui/card"
import { Check } from "lucide-react"

interface AchievementCardProps {
  achievement: {
    id: number
    title: string
    description: string
    unlocked: boolean
    icon: string
  }
}

export default function AchievementCard({ achievement }: AchievementCardProps) {
  return (
    <Card
      className={`p-6 text-center transition-all ${
        achievement.unlocked
          ? "bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20"
          : "bg-muted/30 border-muted/50 opacity-60"
      }`}
    >
      <div className="text-4xl mb-3">{achievement.icon}</div>
      <h3 className="font-bold text-foreground mb-1">{achievement.title}</h3>
      <p className="text-sm text-muted-foreground mb-4">{achievement.description}</p>
      {achievement.unlocked && (
        <div className="flex items-center justify-center gap-2 text-sm font-semibold text-primary">
          <Check className="w-4 h-4" />
          Unlocked
        </div>
      )}
      {!achievement.unlocked && <p className="text-xs text-muted-foreground">Locked</p>}
    </Card>
  )
}
