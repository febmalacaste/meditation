"use client"

import { Card } from "@/components/ui/card"
import { Check } from "lucide-react"

interface Achievement {
  id: number
  title: string
  description: string
  unlocked: boolean
  icon: string
}

interface AchievementBadgeProps {
  achievement: Achievement
}

export default function AchievementBadge({ achievement }: AchievementBadgeProps) {
  return (
    <Card
      className={`p-4 text-center transition-all ${
        achievement.unlocked
          ? "bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20"
          : "bg-muted/50 border-muted opacity-60"
      }`}
    >
      <div className="text-4xl mb-2">{achievement.icon}</div>
      <h4 className="font-bold text-foreground mb-1">{achievement.title}</h4>
      <p className="text-xs text-muted-foreground mb-3">{achievement.description}</p>
      {achievement.unlocked && (
        <div className="flex items-center justify-center gap-1 text-xs text-primary font-semibold">
          <Check className="w-4 h-4" />
          Unlocked
        </div>
      )}
      {!achievement.unlocked && <p className="text-xs text-muted-foreground">Locked</p>}
    </Card>
  )
}
