"use client"

import { Card } from "@/components/ui/card"
import type { ReactNode } from "react"

interface StatsCardProps {
  icon: ReactNode
  label: string
  value: number | string
  color: "primary" | "accent" | "secondary"
}

export default function StatsCard({ icon, label, value, color }: StatsCardProps) {
  const colorClasses = {
    primary: "bg-primary/10 text-primary",
    accent: "bg-accent/10 text-accent",
    secondary: "bg-secondary/20 text-foreground",
  }

  return (
    <Card className="p-6 text-center hover:shadow-md transition-shadow">
      <div className={`w-12 h-12 rounded-full ${colorClasses[color]} flex items-center justify-center mx-auto mb-3`}>
        {icon}
      </div>
      <p className="text-sm text-muted-foreground mb-1">{label}</p>
      <p className="text-3xl font-bold text-foreground">{value}</p>
    </Card>
  )
}
