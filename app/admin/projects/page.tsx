import Link from 'next/link'
import { AdminNav } from '@/components/admin/AdminNav'
import { ProjectDeleteButton } from '@/components/admin/ProjectDeleteButton'
import { coverOf } from '@/lib/covers'
import { getAllProjects } from '@/lib/store'

export default async function AdminProjectsPage() {
  const projects = await getAllProjects()

  return (
    <div className="admin-shell">
      <AdminNav />
      <div className="admin-main">
        <div className="section-head">
          <div>
            <p className="kicker">Library</p>
            <h1 style={{ fontSize: '2.4rem' }}>Projects</h1>
          </div>
          <Link className="btn btn-gold" href="/admin/projects/new">
            New project
          </Link>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Cover</th>
              <th>Title</th>
              <th>Category</th>
              <th>Media</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => {
              const cover = coverOf(project)
              return (
                <tr key={project.id}>
                  <td>{cover ? <img src={cover.src} alt="" /> : '—'}</td>
                  <td>
                    {project.title}
                    <div className="muted">{project.client}</div>
                  </td>
                  <td>{project.category}</td>
                  <td>{project.photos.length}</td>
                  <td>
                    <span className={`badge${project.published ? ' gold' : ''}`}>
                      {project.published ? 'Published' : 'Draft'}
                    </span>
                  </td>
                  <td>
                    <div className="table-actions">
                      <Link href={`/admin/projects/${project.id}`}>Edit</Link>
                      <ProjectDeleteButton id={project.id} title={project.title} />
                    </div>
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
