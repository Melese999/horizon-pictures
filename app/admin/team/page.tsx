import Link from 'next/link'
import { AdminNav } from '@/components/admin/AdminNav'
import { getAllTeam } from '@/lib/store'

export default async function AdminTeamPage() {
  const team = await getAllTeam()

  return (
    <div className="admin-shell">
      <AdminNav />
      <div className="admin-main">
        <div className="section-head">
          <div>
            <p className="kicker">Desk</p>
            <h1 style={{ fontSize: '2.4rem' }}>Team</h1>
          </div>
          <Link className="btn btn-gold" href="/admin/team/new">
            New member
          </Link>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Photo</th>
              <th>Name</th>
              <th>Role</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {team.map((member) => (
              <tr key={member.id}>
                <td>{member.photo ? <img src={member.photo} alt="" /> : '—'}</td>
                <td>{member.name}</td>
                <td>{member.role.en}</td>
                <td>
                  <span className={`badge${member.published ? ' gold' : ''}`}>
                    {member.published ? 'Published' : 'Hidden'}
                  </span>
                </td>
                <td>
                  <Link href={`/admin/team/${member.id}`}>Edit</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
