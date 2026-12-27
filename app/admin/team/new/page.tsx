import { AdminNav } from '@/components/admin/AdminNav'
import { TeamEditor } from '@/components/admin/TeamEditor'

export default function NewTeamPage() {
  return (
    <div className="admin-shell">
      <AdminNav />
      <div className="admin-main">
        <p className="kicker">Desk</p>
        <h1 style={{ fontSize: '2.4rem', marginBottom: 24 }}>New member</h1>
        <TeamEditor />
      </div>
    </div>
  )
}
