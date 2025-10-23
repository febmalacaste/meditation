"use client"

import { useState } from "react"
import { TrendingUp, Award, Calendar, Target, Zap } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Header from "@/components/header"
import StatsCard from "@/components/stats-card"
import WeeklyChart from "@/components/weekly-chart"
import AchievementCard from "@/components/achievement-card"

export default function ProgressPage() {
  const [timeRange, setTimeRange] = useState("week")

  const stats = {
    totalMinutes: 342,
    streak: 12,
    sessionsCompleted: 28,
    thisWeek: 85,
  }

  const weeklyData = [
    { day: "Mon", minutes: 15 },
    { day: "Tue", minutes: 20 },
    { day: "Wed", minutes: 10 },
    { day: "Thu", minutes: 25 },
    { day: "Fri", minutes: 15 },
    { day: "Sat", minutes: 0 },
    { day: "Sun", minutes: 0 },
  ]

  const achievements = [
    {
      id: 1,
      title: "First Steps",
      description: "Complete your first meditation",
      unlocked: true,
      icon: "🌱",
    },
    {
      id: 2,
      title: "Week Warrior",
      description: "Meditate 7 days in a row",
      unlocked: true,
      icon: "⚡",
    },
    {
      id: 3,
      title: "Zen Master",
      description: "Complete 50 sessions",
      unlocked: false,
      icon: "🧘",
    },
    {
      id: 4,
      title: "Hour Power",
      description: "Meditate for 60 minutes total",
      unlocked: true,
      icon: "⏱️",
    },
    {
      id: 5,
      title: "Consistency King",
      description: "Maintain a 30-day streak",
      unlocked: false,
      icon: "👑",
    },
    {
      id: 6,
      title: "Mindful Milestone",
      description: "Complete 100 sessions",
      unlocked: false,
      icon: "🎯",
    },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
      <Header />

      {/* Hero Section */}
      <section className="px-4 py-12 md:py-16">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Your Progress</h1>
            <p className="text-lg text-muted-foreground text-balance">
              Track your meditation journey and celebrate your achievements
            </p>
          </div>

          {/* Key Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
            <StatsCard icon={<Zap className="w-6 h-6" />} label="Day Streak" value={stats.streak} color="accent" />
            <StatsCard
              icon={<Calendar className="w-6 h-6" />}
              label="This Week"
              value={`${stats.thisWeek}m`}
              color="primary"
            />
            <StatsCard
              icon={<TrendingUp className="w-6 h-6" />}
              label="Total Minutes"
              value={stats.totalMinutes}
              color="secondary"
            />
            <StatsCard
              icon={<Target className="w-6 h-6" />}
              label="Sessions"
              value={stats.sessionsCompleted}
              color="accent"
            />
          </div>
        </div>
      </section>

      {/* Charts and Details */}
      <section className="px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <Tabs defaultValue="weekly" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="weekly">Weekly Breakdown</TabsTrigger>
              <TabsTrigger value="achievements">Achievements</TabsTrigger>
            </TabsList>

            <TabsContent value="weekly" className="space-y-6">
              <Card className="p-8">
                <h2 className="text-2xl font-bold text-foreground mb-6">Weekly Activity</h2>
                <WeeklyChart data={weeklyData} />
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="p-6">
                  <h3 className="text-lg font-bold text-foreground mb-4">Weekly Goal</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-muted-foreground">Progress</span>
                        <span className="text-sm font-semibold text-foreground">{stats.thisWeek} / 150 min</span>
                      </div>
                      <div className="w-full h-3 bg-secondary/30 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-300"
                          style={{ width: `${(stats.thisWeek / 150) * 100}%` }}
                        />
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      You're {150 - stats.thisWeek} minutes away from your weekly goal!
                    </p>
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="text-lg font-bold text-foreground mb-4">Streak Info</h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Current Streak</p>
                      <p className="text-3xl font-bold text-primary">{stats.streak} days</p>
                    </div>
                    <p className="text-sm text-muted-foreground">Keep it up! Your longest streak is 15 days.</p>
                    <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                      View Streak History
                    </Button>
                  </div>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="achievements" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {achievements.map((achievement) => (
                  <AchievementCard key={achievement.id} achievement={achievement} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Insights Section */}
      <section className="px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20 p-8">
            <div className="flex items-start gap-4">
              <Award className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">You're on Fire!</h3>
                <p className="text-muted-foreground mb-4">
                  Your 12-day streak is your best yet! Keep meditating daily to unlock the "Consistency King"
                  achievement.
                </p>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  Continue Your Journey
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </main>
  )
}
