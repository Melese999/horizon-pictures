import { notFound } from 'next/navigation'
import { AdminNav } from '@/components/admin/AdminNav'
import { NewsEditor } from '@/components/admin/NewsEditor'
import { getNewsById } from '@/lib/store'

export default async function EditNewsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const post = await getNewsById(id)
  if (!post) notFound()

  return (
    <div className="admin-shell">
      <AdminNav />
      <div className="admin-main">
        <p className="kicker">Desk</p>
        <h1 style={{ fontSize: '2.4rem', marginBottom: 24 }}>Edit post</h1>
        <NewsEditor post={post} />
      </div>
    </div>
  )
}
