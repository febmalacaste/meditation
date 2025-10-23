"use client"

import { useState, useMemo } from "react"
import { Search, Filter, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Header from "@/components/header"
import SessionCard from "@/components/session-card"
import SessionPlayer from "@/components/session-player"
import Link from "next/link"

export default function SessionsPage() {
  const [selectedSession, setSelectedSession] = useState<any>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedDifficulty, setSelectedDifficulty] = useState<string | null>(null)
  const [selectedDuration, setSelectedDuration] = useState<string | null>(null)
  const [sortBy, setSortBy] = useState<"newest" | "popular" | "duration">("newest")

  const allSessions = [
    {
      id: 1,
      title: "Morning Glow",
      description: "Start your day with intention",
      duration: 10,
      category: "Morning",
      image: "/sunrise-meditation-peaceful-morning.jpg",
      instructor: "Luna",
      difficulty: "Beginner",
      plays: 1250,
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
      plays: 2100,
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
      plays: 1890,
    },
    {
      id: 4,
      title: "Focus Flow",
      description: "Enhance concentration and clarity",
      duration: 12,
      category: "Focus",
      image: "/focus-meditation-clear-mind.jpg",
      instructor: "Alex",
      difficulty: "Beginner",
      plays: 950,
    },
    {
      id: 5,
      title: "Deep Relaxation",
      description: "Complete body and mind relaxation",
      duration: 25,
      category: "Wellness",
      image: "/deep-relaxation-meditation.jpg",
      instructor: "Sophia",
      difficulty: "Intermediate",
      plays: 1650,
    },
    {
      id: 6,
      title: "Evening Wind Down",
      description: "Prepare your mind for rest",
      duration: 15,
      category: "Evening",
      image: "/evening-meditation-sunset.jpg",
      instructor: "Luna",
      difficulty: "Beginner",
      plays: 1420,
    },
    {
      id: 7,
      title: "Loving Kindness",
      description: "Cultivate compassion and gratitude",
      duration: 18,
      category: "Wellness",
      image: "/loving-kindness-meditation.jpg",
      instructor: "Maya",
      difficulty: "Intermediate",
      plays: 1100,
    },
    {
      id: 8,
      title: "Advanced Breathing",
      description: "Master advanced breathing techniques",
      duration: 30,
      category: "Focus",
      image: "/breathing-meditation-advanced.jpg",
      instructor: "Alex",
      difficulty: "Advanced",
      plays: 650,
    },
    {
      id: 9,
      title: "Body Scan",
      description: "Progressive body awareness",
      duration: 20,
      category: "Wellness",
      image: "/body-scan-meditation.jpg",
      instructor: "Sophia",
      difficulty: "Beginner",
      plays: 1340,
    },
    {
      id: 10,
      title: "Mindful Walking",
      description: "Meditation in motion",
      duration: 15,
      category: "Morning",
      image: "/mindful-walking-meditation.jpg",
      instructor: "Luna",
      difficulty: "Beginner",
      plays: 890,
    },
  ]

  const categories = ["Morning", "Evening", "Sleep", "Wellness", "Focus"]
  const difficulties = ["Beginner", "Intermediate", "Advanced"]
  const durations = ["Under 10 min", "10-15 min", "15-20 min", "20+ min"]

  const filteredSessions = useMemo(() => {
    const filtered = allSessions.filter((session) => {
      const matchesSearch =
        session.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        session.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        session.instructor.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesCategory = !selectedCategory || session.category === selectedCategory
      const matchesDifficulty = !selectedDifficulty || session.difficulty === selectedDifficulty

      let matchesDuration = true
      if (selectedDuration) {
        if (selectedDuration === "Under 10 min") matchesDuration = session.duration < 10
        else if (selectedDuration === "10-15 min") matchesDuration = session.duration >= 10 && session.duration <= 15
        else if (selectedDuration === "15-20 min") matchesDuration = session.duration > 15 && session.duration <= 20
        else if (selectedDuration === "20+ min") matchesDuration = session.duration > 20
      }

      return matchesSearch && matchesCategory && matchesDifficulty && matchesDuration
    })

    // Sort
    if (sortBy === "popular") {
      filtered.sort((a, b) => b.plays - a.plays)
    } else if (sortBy === "duration") {
      filtered.sort((a, b) => a.duration - b.duration)
    } else {
      filtered.sort((a, b) => b.id - a.id)
    }

    return filtered
  }, [searchQuery, selectedCategory, selectedDifficulty, selectedDuration, sortBy])

  if (selectedSession) {
    return <SessionPlayer session={selectedSession} onClose={() => setSelectedSession(null)} onComplete={() => {}} />
  }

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
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">Session Library</h1>
          </div>

          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search sessions, instructors..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Filters and Sort */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Category</label>
              <select
                value={selectedCategory || ""}
                onChange={(e) => setSelectedCategory(e.target.value || null)}
                className="w-full px-3 py-2 bg-card border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Difficulty Filter */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Difficulty</label>
              <select
                value={selectedDifficulty || ""}
                onChange={(e) => setSelectedDifficulty(e.target.value || null)}
                className="w-full px-3 py-2 bg-card border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">All Levels</option>
                {difficulties.map((diff) => (
                  <option key={diff} value={diff}>
                    {diff}
                  </option>
                ))}
              </select>
            </div>

            {/* Duration Filter */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Duration</label>
              <select
                value={selectedDuration || ""}
                onChange={(e) => setSelectedDuration(e.target.value || null)}
                className="w-full px-3 py-2 bg-card border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Any Duration</option>
                {durations.map((dur) => (
                  <option key={dur} value={dur}>
                    {dur}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "newest" | "popular" | "duration")}
                className="w-full px-3 py-2 bg-card border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="newest">Newest</option>
                <option value="popular">Most Popular</option>
                <option value="duration">Shortest First</option>
              </select>
            </div>

            {/* Reset Filters */}
            <div className="flex items-end">
              <Button
                variant="outline"
                onClick={() => {
                  setSelectedCategory(null)
                  setSelectedDifficulty(null)
                  setSelectedDuration(null)
                  setSearchQuery("")
                  setSortBy("newest")
                }}
                className="w-full"
              >
                <Filter className="w-4 h-4 mr-2" />
                Reset
              </Button>
            </div>
          </div>

          {/* Results Count */}
          <div className="mb-6">
            <p className="text-sm text-muted-foreground">
              Showing {filteredSessions.length} of {allSessions.length} sessions
            </p>
          </div>

          {/* Sessions Grid */}
          {filteredSessions.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSessions.map((session) => (
                <SessionCard key={session.id} session={session} onPlay={() => setSelectedSession(session)} />
              ))}
            </div>
          ) : (
            <Card className="p-12 text-center">
              <p className="text-lg text-muted-foreground mb-2">No sessions found</p>
              <p className="text-sm text-muted-foreground">Try adjusting your filters or search query</p>
            </Card>
          )}
        </div>
      </section>
    </main>
  )
}
