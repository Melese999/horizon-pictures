import { notFound } from 'next/navigation'
import { AdminNav } from '@/components/admin/AdminNav'
import { TeamEditor } from '@/components/admin/TeamEditor'
import { getTeamById } from '@/lib/store'

export default async function EditTeamPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const member = await getTeamById(id)
  if (!member) notFound()

  return (
    <div className="admin-shell">
      <AdminNav />
      <div className="admin-main">
        <p className="kicker">Desk</p>
        <h1 style={{ fontSize: '2.4rem', marginBottom: 24 }}>Edit member</h1>
        <TeamEditor member={member} />
      </div>
    </div>
  )
}
