"use client"

import { useState } from "react"
import { ArrowLeft, Save, Bell, Heart, Lock, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Header from "@/components/header"
import Link from "next/link"

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<"profile" | "notifications" | "preferences" | "account">("profile")
  const [saved, setSaved] = useState(false)

  const [profile, setProfile] = useState({
    name: "Sarah Johnson",
    email: "sarah@example.com",
    avatar: "SJ",
  })

  const [notifications, setNotifications] = useState({
    dailyReminder: true,
    sessionNotifications: true,
    streakReminders: true,
    weeklyReport: false,
    newSessions: true,
  })

  const [preferences, setPreferences] = useState({
    preferredDifficulty: "Beginner",
    preferredDuration: "15",
    favoriteCategories: ["Wellness", "Sleep"],
    meditationGoal: "10",
    theme: "light",
  })

  const [account, setAccount] = useState({
    twoFactorAuth: false,
    dataExport: false,
    accountPrivacy: "private",
  })

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "preferences", label: "Preferences", icon: Heart },
    { id: "account", label: "Account", icon: Lock },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
      <Header />

      <section className="px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <Link href="/">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">Settings</h1>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
                    activeTab === tab.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-card text-foreground hover:bg-secondary/50"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              )
            })}
          </div>

          {/* Profile Tab */}
          {activeTab === "profile" && (
            <Card className="p-6 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">Profile Information</h2>

              <div className="space-y-6">
                {/* Avatar */}
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-2xl font-bold">
                    {profile.avatar}
                  </div>
                  <div>
                    <Button variant="outline" size="sm" className="mb-2 bg-transparent">
                      Change Avatar
                    </Button>
                    <p className="text-sm text-muted-foreground">JPG, PNG or GIF. Max 5MB.</p>
                  </div>
                </div>

                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    className="w-full px-4 py-2 bg-card border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    className="w-full px-4 py-2 bg-card border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <Button onClick={handleSave} className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Save className="w-4 h-4 mr-2" />
                  {saved ? "Saved!" : "Save Changes"}
                </Button>
              </div>
            </Card>
          )}

          {/* Notifications Tab */}
          {activeTab === "notifications" && (
            <Card className="p-6 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">Notification Preferences</h2>

              <div className="space-y-4">
                {[
                  { key: "dailyReminder", label: "Daily Reminder", description: "Get reminded to meditate each day" },
                  {
                    key: "sessionNotifications",
                    label: "Session Notifications",
                    description: "Notifications when new sessions are available",
                  },
                  {
                    key: "streakReminders",
                    label: "Streak Reminders",
                    description: "Reminders to maintain your meditation streak",
                  },
                  {
                    key: "weeklyReport",
                    label: "Weekly Report",
                    description: "Receive a summary of your weekly progress",
                  },
                  {
                    key: "newSessions",
                    label: "New Sessions",
                    description: "Notifications about newly added meditation sessions",
                  },
                ].map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center justify-between p-4 bg-card rounded-lg border border-border"
                  >
                    <div>
                      <p className="font-medium text-foreground">{item.label}</p>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={notifications[item.key as keyof typeof notifications] as boolean}
                      onChange={(e) =>
                        setNotifications({
                          ...notifications,
                          [item.key]: e.target.checked,
                        })
                      }
                      className="w-5 h-5 rounded border-border cursor-pointer"
                    />
                  </div>
                ))}

                <Button onClick={handleSave} className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Save className="w-4 h-4 mr-2" />
                  {saved ? "Saved!" : "Save Changes"}
                </Button>
              </div>
            </Card>
          )}

          {/* Preferences Tab */}
          {activeTab === "preferences" && (
            <Card className="p-6 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">Meditation Preferences</h2>

              <div className="space-y-6">
                {/* Preferred Difficulty */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Preferred Difficulty Level</label>
                  <select
                    value={preferences.preferredDifficulty}
                    onChange={(e) => setPreferences({ ...preferences, preferredDifficulty: e.target.value })}
                    className="w-full px-4 py-2 bg-card border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </div>

                {/* Preferred Duration */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Preferred Session Duration (minutes)
                  </label>
                  <select
                    value={preferences.preferredDuration}
                    onChange={(e) => setPreferences({ ...preferences, preferredDuration: e.target.value })}
                    className="w-full px-4 py-2 bg-card border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="5">5 minutes</option>
                    <option value="10">10 minutes</option>
                    <option value="15">15 minutes</option>
                    <option value="20">20 minutes</option>
                    <option value="30">30 minutes</option>
                  </select>
                </div>

                {/* Favorite Categories */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">Favorite Categories</label>
                  <div className="grid grid-cols-2 gap-3">
                    {["Morning", "Evening", "Sleep", "Wellness", "Focus"].map((cat) => (
                      <label key={cat} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={preferences.favoriteCategories.includes(cat)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setPreferences({
                                ...preferences,
                                favoriteCategories: [...preferences.favoriteCategories, cat],
                              })
                            } else {
                              setPreferences({
                                ...preferences,
                                favoriteCategories: preferences.favoriteCategories.filter((c) => c !== cat),
                              })
                            }
                          }}
                          className="w-4 h-4 rounded border-border cursor-pointer"
                        />
                        <span className="text-foreground">{cat}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Daily Goal */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Daily Meditation Goal (minutes)
                  </label>
                  <input
                    type="number"
                    value={preferences.meditationGoal}
                    onChange={(e) => setPreferences({ ...preferences, meditationGoal: e.target.value })}
                    className="w-full px-4 py-2 bg-card border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                {/* Theme */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Theme</label>
                  <select
                    value={preferences.theme}
                    onChange={(e) => setPreferences({ ...preferences, theme: e.target.value })}
                    className="w-full px-4 py-2 bg-card border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="light">Light</option>
                    <option value="dark">Dark</option>
                    <option value="auto">Auto</option>
                  </select>
                </div>

                <Button onClick={handleSave} className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Save className="w-4 h-4 mr-2" />
                  {saved ? "Saved!" : "Save Changes"}
                </Button>
              </div>
            </Card>
          )}

          {/* Account Tab */}
          {activeTab === "account" && (
            <Card className="p-6 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">Account Settings</h2>

              <div className="space-y-6">
                {/* Two Factor Auth */}
                <div className="p-4 bg-card rounded-lg border border-border">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">Two-Factor Authentication</p>
                      <p className="text-sm text-muted-foreground">Add an extra layer of security to your account</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={account.twoFactorAuth}
                      onChange={(e) => setAccount({ ...account, twoFactorAuth: e.target.checked })}
                      className="w-5 h-5 rounded border-border cursor-pointer"
                    />
                  </div>
                </div>

                {/* Account Privacy */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Account Privacy</label>
                  <select
                    value={account.accountPrivacy}
                    onChange={(e) => setAccount({ ...account, accountPrivacy: e.target.value })}
                    className="w-full px-4 py-2 bg-card border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="private">Private</option>
                    <option value="friends">Friends Only</option>
                    <option value="public">Public</option>
                  </select>
                </div>

                {/* Data Export */}
                <div className="p-4 bg-card rounded-lg border border-border">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">Export Your Data</p>
                      <p className="text-sm text-muted-foreground">Download a copy of your meditation data</p>
                    </div>
                    <Button variant="outline" size="sm">
                      Export
                    </Button>
                  </div>
                </div>

                {/* Danger Zone */}
                <div className="pt-6 border-t border-border">
                  <h3 className="text-lg font-bold text-destructive mb-4">Danger Zone</h3>
                  <Button variant="destructive" className="w-full">
                    Delete Account
                  </Button>
                </div>

                <Button onClick={handleSave} className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Save className="w-4 h-4 mr-2" />
                  {saved ? "Saved!" : "Save Changes"}
                </Button>
              </div>
            </Card>
          )}
        </div>
      </section>
    </main>
  )
}
