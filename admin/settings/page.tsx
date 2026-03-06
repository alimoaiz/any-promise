'use client'

import { useState } from 'react'

export default function AdminSettings() {
  const [settings, setSettings] = useState({
    siteTitle: 'The Author',
    siteTagline: 'Stories that resonate',
    accentColor: '#c9a961',
    accentColorAlt: '#b8999a',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Save settings to database
    alert('Settings saved (mock)')
  }

  return (
    <div className="p-8">
      <h1 className="font-serif text-4xl font-bold text-charcoal mb-8">Site Settings</h1>

      <form onSubmit={handleSubmit} className="max-w-2xl space-y-6 bg-white border border-border p-8">
        <div>
          <label className="block text-sm font-medium text-charcoal mb-2">Site Title</label>
          <input
            type="text"
            value={settings.siteTitle}
            onChange={(e) => setSettings({ ...settings, siteTitle: e.target.value })}
            className="w-full px-4 py-2 border border-border"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-charcoal mb-2">Site Tagline</label>
          <input
            type="text"
            value={settings.siteTagline}
            onChange={(e) => setSettings({ ...settings, siteTagline: e.target.value })}
            className="w-full px-4 py-2 border border-border"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-charcoal mb-2">Accent Color</label>
          <div className="flex gap-4">
            <input
              type="color"
              value={settings.accentColor}
              onChange={(e) => setSettings({ ...settings, accentColor: e.target.value })}
              className="w-16 h-10"
            />
            <input
              type="text"
              value={settings.accentColor}
              onChange={(e) => setSettings({ ...settings, accentColor: e.target.value })}
              className="flex-1 px-4 py-2 border border-border"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-charcoal mb-2">Accent Color (Alt)</label>
          <div className="flex gap-4">
            <input
              type="color"
              value={settings.accentColorAlt}
              onChange={(e) => setSettings({ ...settings, accentColorAlt: e.target.value })}
              className="w-16 h-10"
            />
            <input
              type="text"
              value={settings.accentColorAlt}
              onChange={(e) => setSettings({ ...settings, accentColorAlt: e.target.value })}
              className="flex-1 px-4 py-2 border border-border"
            />
          </div>
        </div>

        <button
          type="submit"
          className="px-6 py-3 bg-gold text-white hover:bg-rose transition-colors font-medium"
        >
          Save Settings
        </button>
      </form>
    </div>
  )
}
