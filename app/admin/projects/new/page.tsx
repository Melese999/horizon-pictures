import { AdminNav } from '@/components/admin/AdminNav'
import { ProjectEditor } from '@/components/admin/ProjectEditor'

export default function NewProjectPage() {
  return (
    <div className="admin-shell">
      <AdminNav />
      <div className="admin-main">
        <ProjectEditor />
      </div>
    </div>
  )
}
