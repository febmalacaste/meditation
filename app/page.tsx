"use client"

import { useState } from "react"
import { Heart, Flame, Clock, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Header from "@/components/header"
import SessionCard from "@/components/session-card"
import StatsCard from "@/components/stats-card"
import SessionPlayer from "@/components/session-player"
import Link from "next/link"

export default function Home() {
  const [selectedSession, setSelectedSession] = useState<any>(null)
  const [stats, setStats] = useState({
    totalMinutes: 342,
    streak: 12,
    sessionsCompleted: 28,
  })

  const featuredSessions = [
    {
      id: 1,
      title: "Morning Glow",
      description: "Start your day with intention",
      duration: 10,
      category: "Morning",
      image: "/sunrise-meditation-peaceful-morning.jpg",
      instructor: "Luna",
      difficulty: "Beginner",
    },
    {
      id: 2,
      title: "Stress Relief",
      description: "Release tension and find calm",
      duration: 15,
      category: "Wellness",
      image: "/calming-meditation-peaceful-nature.jpg",
      instructor: "Sophia",
      difficulty: "Beginner",
    },
    {
      id: 3,
      title: "Sleep Serenity",
      description: "Drift into peaceful sleep",
      duration: 20,
      category: "Sleep",
      image: "/night-sky-stars-peaceful-sleep.jpg",
      instructor: "Maya",
      difficulty: "Beginner",
    },
  ]

  if (selectedSession) {
    return (
      <SessionPlayer
        session={selectedSession}
        onClose={() => setSelectedSession(null)}
        onComplete={() => {
          setStats({
            ...stats,
            totalMinutes: stats.totalMinutes + selectedSession.duration,
            sessionsCompleted: stats.sessionsCompleted + 1,
          })
          setSelectedSession(null)
        }}
      />
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
      <Header />

      {/* Hero Section */}
      <section className="px-4 py-12 md:py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Find Your Inner Peace</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Guided meditations designed to help you relax, focus, and thrive
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
            <StatsCard icon={<Flame className="w-6 h-6" />} label="Day Streak" value={stats.streak} color="accent" />
            <StatsCard
              icon={<Clock className="w-6 h-6" />}
              label="Total Minutes"
              value={stats.totalMinutes}
              color="primary"
            />
            <StatsCard
              icon={<Sparkles className="w-6 h-6" />}
              label="Sessions"
              value={stats.sessionsCompleted}
              color="secondary"
            />
          </div>
        </div>
      </section>

      {/* Featured Sessions */}
      <section className="px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-foreground">Featured Sessions</h2>
            <Link href="/sessions">
              <Button variant="ghost" className="text-primary hover:text-primary/80">
                View All →
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredSessions.map((session) => (
              <SessionCard key={session.id} session={session} onPlay={() => setSelectedSession(session)} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-16">
        <div className="max-w-2xl mx-auto">
          <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20 p-8 text-center">
            <Heart className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-foreground mb-3">Ready to Transform Your Day?</h3>
            <p className="text-muted-foreground mb-6">
              Join thousands of women finding peace and clarity through daily meditation
            </p>
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Start Your Journey
            </Button>
          </Card>
        </div>
      </section>
    </main>
  )
}
