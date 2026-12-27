import { AdminNav } from '@/components/admin/AdminNav'
import { SettingsForm } from '@/components/admin/SettingsForm'
import { getSettings } from '@/lib/store'

export default async function SettingsPage() {
  const settings = await getSettings()

  return (
    <div className="admin-shell">
      <AdminNav />
      <div className="admin-main">
        <p className="kicker">Studio</p>
        <h1 style={{ fontSize: '2.4rem', marginBottom: 24 }}>Settings</h1>
        <SettingsForm settings={settings} />
      </div>
    </div>
  )
}
