import Link from "next/link";

export default function DashboardLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="dashboard-layout">
      <aside className="dashboard-sidebar">
        <p className="sidebar-label">YOUR STUDIO</p>
        <nav aria-label="Dashboard navigation">
          <Link className="sidebar-link sidebar-active" href="/dashboard"><span aria-hidden="true">◫</span> Overview</Link>
          <Link className="sidebar-link" href="/dashboard/posts"><span aria-hidden="true">＋</span> Manage posts</Link>
          <Link className="sidebar-link" href="/blog"><span aria-hidden="true">▤</span> Journal</Link>
          <Link className="sidebar-link" href="/about"><span aria-hidden="true">✳</span> Community</Link>
        </nav>
        <div className="sidebar-tip"><span>✳</span><p><strong>Keep showing up.</strong><br />Your next idea is closer than you think.</p></div>
      </aside>
      <section className="dashboard-content">{children}</section>
    </div>
  );
}
