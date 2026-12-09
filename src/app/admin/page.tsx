import { auth } from "@/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";

export default async function AdminPage() {
  const session = await auth();
  if (session?.user.role !== "ADMIN") redirect("/dashboard");

  const users = await db.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      _count: { select: { posts: { where: { published: true } } } },
    },
    orderBy: { createdAt: "asc" },
  });

  return (
    <section className="admin-page">
      <p className="eyebrow"><span className="eyebrow-dot" /> CREATORHUB CONTROL ROOM</p>
      <h1>System <span>members.</span></h1>
      <p className="content-lede">An overview of CreatorHub accounts and their published work.</p>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead><tr><th scope="col">Member</th><th scope="col">Email</th><th scope="col">Role</th><th scope="col">Published posts</th></tr></thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.name ?? "Unnamed member"}</td>
                <td>{user.email ?? "—"}</td>
                <td><span className={`role-badge role-${user.role.toLowerCase()}`}>{user.role}</span></td>
                <td>{user._count.posts}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {users.length === 0 && <p className="admin-empty">No accounts have been created yet.</p>}
      </div>
    </section>
  );
}
