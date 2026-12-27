import Link from 'next/link'
import { AdminNav } from '@/components/admin/AdminNav'
import { coverOf } from '@/lib/covers'
import { getStore } from '@/lib/store'

export default async function AdminHomePage() {
  const store = await getStore()
  const published = store.projects.filter((project) => project.published).length
  const drafts = store.projects.length - published
  const photos = store.projects.reduce((sum, project) => sum + project.photos.length, 0)
  const fresh = store.inquiries.filter((inquiry) => inquiry.status === 'new').length

  return (
    <div className="admin-shell">
      <AdminNav />
      <div className="admin-main">
        <p className="kicker">Overview</p>
        <h1 style={{ fontSize: '2.4rem' }}>Studio desk</h1>
        <div className="stat-row">
          <div className="stat">
            <strong>{published}</strong>
            <span className="muted">Published projects</span>
          </div>
          <div className="stat">
            <strong>{drafts}</strong>
            <span className="muted">Drafts</span>
          </div>
          <div className="stat">
            <strong>{photos}</strong>
            <span className="muted">Photographs and videos</span>
          </div>
          <div className="stat">
            <strong>{fresh}</strong>
            <span className="muted">New inquiries</span>
          </div>
        </div>
        <div className="actions" style={{ marginBottom: 28 }}>
          <Link className="btn btn-gold" href="/admin/projects/new">
            New project
          </Link>
          <Link className="btn btn-ghost" href="/admin/projects">
            Manage work
          </Link>
        </div>
        <h2 style={{ fontSize: '1.4rem', marginBottom: 12 }}>Latest projects</h2>
        <table className="table">
          <thead>
            <tr>
              <th>Cover</th>
              <th>Title</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {store.projects.slice(0, 6).map((project) => {
              const cover = coverOf(project)
              return (
                <tr key={project.id}>
                  <td>{cover ? <img src={cover.src} alt="" /> : '—'}</td>
                  <td>{project.title}</td>
                  <td>
                    <span className={`badge${project.published ? ' gold' : ''}`}>
                      {project.published ? 'Published' : 'Draft'}
                    </span>
                  </td>
                  <td>
                    <Link href={`/admin/projects/${project.id}`}>Edit</Link>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
