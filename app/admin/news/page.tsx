import Link from 'next/link'
import { AdminNav } from '@/components/admin/AdminNav'
import { getAllNews } from '@/lib/store'

export default async function AdminNewsPage() {
  const news = await getAllNews()

  return (
    <div className="admin-shell">
      <AdminNav />
      <div className="admin-main">
        <div className="section-head">
          <div>
            <p className="kicker">Desk</p>
            <h1 style={{ fontSize: '2.4rem' }}>News</h1>
          </div>
          <Link className="btn btn-gold" href="/admin/news/new">
            New post
          </Link>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Cover</th>
              <th>Title</th>
              <th>Date</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {news.map((post) => (
              <tr key={post.id}>
                <td>{post.cover ? <img src={post.cover} alt="" /> : '—'}</td>
                <td>{post.title.en}</td>
                <td>{post.date}</td>
                <td>
                  <span className={`badge${post.published ? ' gold' : ''}`}>
                    {post.published ? 'Published' : 'Draft'}
                  </span>
                </td>
                <td>
                  <Link href={`/admin/news/${post.id}`}>Edit</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
