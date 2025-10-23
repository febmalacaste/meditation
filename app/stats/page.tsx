"use client"

import { useState } from "react"
import { ArrowLeft, Trophy, Target, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Header from "@/components/header"
import ProgressChart from "@/components/progress-chart"
import AchievementBadge from "@/components/achievement-badge"
import Link from "next/link"

export default function StatsPage() {
  const [timeRange, setTimeRange] = useState<"week" | "month" | "year">("month")

  const stats = {
    totalMinutes: 342,
    streak: 12,
    sessionsCompleted: 28,
    averagePerDay: 2.4,
    longestStreak: 18,
  }

  const weeklyData = [
    { day: "Mon", minutes: 15 },
    { day: "Tue", minutes: 20 },
    { day: "Wed", minutes: 10 },
    { day: "Thu", minutes: 25 },
    { day: "Fri", minutes: 30 },
    { day: "Sat", minutes: 35 },
    { day: "Sun", minutes: 28 },
  ]

  const monthlyData = [
    { week: "Week 1", minutes: 85 },
    { week: "Week 2", minutes: 92 },
    { week: "Week 3", minutes: 78 },
    { week: "Week 4", minutes: 87 },
  ]

  const achievements = [
    { id: 1, title: "First Step", description: "Complete your first session", unlocked: true, icon: "🌱" },
    { id: 2, title: "Week Warrior", description: "Meditate 7 days in a row", unlocked: true, icon: "⚡" },
    { id: 3, title: "Zen Master", description: "Complete 50 sessions", unlocked: false, icon: "🧘" },
    { id: 4, title: "Night Owl", description: "Complete 10 evening sessions", unlocked: true, icon: "🌙" },
    { id: 5, title: "Century Club", description: "Reach 100 total minutes", unlocked: true, icon: "💯" },
    { id: 6, title: "Consistency King", description: "Maintain 30-day streak", unlocked: false, icon: "👑" },
  ]

  const categoryBreakdown = [
    { category: "Sleep", minutes: 120, percentage: 35 },
    { category: "Wellness", minutes: 95, percentage: 28 },
    { category: "Morning", minutes: 85, percentage: 25 },
    { category: "Focus", minutes: 42, percentage: 12 },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
      <Header />

      <section className="px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <Link href="/">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">Your Progress</h1>
          </div>

          {/* Key Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
            <Card className="p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-2">{stats.totalMinutes}</div>
              <p className="text-sm text-muted-foreground">Total Minutes</p>
            </Card>
            <Card className="p-6 text-center">
              <div className="text-3xl font-bold text-accent mb-2">{stats.streak}</div>
              <p className="text-sm text-muted-foreground">Current Streak</p>
            </Card>
            <Card className="p-6 text-center">
              <div className="text-3xl font-bold text-secondary mb-2">{stats.sessionsCompleted}</div>
              <p className="text-sm text-muted-foreground">Sessions</p>
            </Card>
            <Card className="p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-2">{stats.averagePerDay}</div>
              <p className="text-sm text-muted-foreground">Avg/Day</p>
            </Card>
            <Card className="p-6 text-center">
              <div className="text-3xl font-bold text-accent mb-2">{stats.longestStreak}</div>
              <p className="text-sm text-muted-foreground">Best Streak</p>
            </Card>
          </div>

          {/* Progress Chart */}
          <Card className="p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">Meditation Activity</h2>
              <div className="flex gap-2">
                {(["week", "month", "year"] as const).map((range) => (
                  <Button
                    key={range}
                    variant={timeRange === range ? "default" : "outline"}
                    size="sm"
                    onClick={() => setTimeRange(range)}
                    className="capitalize"
                  >
                    {range}
                  </Button>
                ))}
              </div>
            </div>
            <ProgressChart data={timeRange === "week" ? weeklyData : monthlyData} />
          </Card>

          {/* Category Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <Card className="p-6">
              <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                <Target className="w-5 h-5 text-primary" />
                Category Breakdown
              </h3>
              <div className="space-y-4">
                {categoryBreakdown.map((item) => (
                  <div key={item.category}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-foreground">{item.category}</span>
                      <span className="text-sm text-muted-foreground">{item.minutes} min</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-primary to-accent h-2 rounded-full"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Streak Info */}
            <Card className="p-6 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
              <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                <Zap className="w-5 h-5 text-accent" />
                Streak Insights
              </h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Current Streak</p>
                  <p className="text-2xl font-bold text-foreground">{stats.streak} days</p>
                  <p className="text-xs text-muted-foreground mt-1">Keep it going! 🔥</p>
                </div>
                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-1">Personal Best</p>
                  <p className="text-2xl font-bold text-foreground">{stats.longestStreak} days</p>
                  <p className="text-xs text-muted-foreground mt-1">You can beat this!</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Achievements */}
          <Card className="p-6">
            <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
              <Trophy className="w-6 h-6 text-accent" />
              Achievements
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {achievements.map((achievement) => (
                <AchievementBadge key={achievement.id} achievement={achievement} />
              ))}
            </div>
          </Card>
        </div>
      </section>
    </main>
  )
}
