import { AdminNav } from '@/components/admin/AdminNav'
import { NewsEditor } from '@/components/admin/NewsEditor'

export default function NewNewsPage() {
  return (
    <div className="admin-shell">
      <AdminNav />
      <div className="admin-main">
        <p className="kicker">Desk</p>
        <h1 style={{ fontSize: '2.4rem', marginBottom: 24 }}>New post</h1>
        <NewsEditor />
      </div>
    </div>
  )
}
