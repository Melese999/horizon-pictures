import { AdminNav } from '@/components/admin/AdminNav'
import { InquiryDesk } from '@/components/admin/InquiryDesk'
import { getStore } from '@/lib/store'

export default async function InquiriesPage() {
  const store = await getStore()

  return (
    <div className="admin-shell">
      <AdminNav />
      <div className="admin-main">
        <p className="kicker">Inbox</p>
        <h1 style={{ fontSize: '2.4rem', marginBottom: 24 }}>Inquiries</h1>
        <InquiryDesk inquiries={store.inquiries} />
      </div>
    </div>
  )
}
