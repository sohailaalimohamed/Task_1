import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
import { hashPassword } from "../src/lib/password";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("DATABASE_URL must be set before running the seed.");

const adapter = new PrismaPg({ connectionString, enableChannelBinding: true });
const db = new PrismaClient({ adapter });

async function main() {
  const [adminPasswordHash, editorPasswordHash, viewerPasswordHash] = await Promise.all([
    hashPassword("admin123"),
    hashPassword("editor123"),
    hashPassword("viewer123"),
  ]);

  const [admin, editor] = await Promise.all([
    db.user.upsert({
      where: { email: "admin@creatorhub.dev" },
      update: { name: "CreatorHub Admin", role: "ADMIN", passwordHash: adminPasswordHash },
      create: { name: "CreatorHub Admin", email: "admin@creatorhub.dev", role: "ADMIN", passwordHash: adminPasswordHash },
    }),
    db.user.upsert({
      where: { email: "editor@creatorhub.dev" },
      update: { name: "CreatorHub Editor", role: "EDITOR", passwordHash: editorPasswordHash },
      create: { name: "CreatorHub Editor", email: "editor@creatorhub.dev", role: "EDITOR", passwordHash: editorPasswordHash },
    }),
    db.user.upsert({
      where: { email: "viewer@creatorhub.dev" },
      update: { name: "CreatorHub Viewer", role: "VIEWER", passwordHash: viewerPasswordHash },
      create: { name: "CreatorHub Viewer", email: "viewer@creatorhub.dev", role: "VIEWER", passwordHash: viewerPasswordHash },
    }),
  ]);

  await Promise.all([
    db.post.upsert({
      where: { slug: "first-post" },
      update: {},
      create: {
        slug: "first-post",
        title: "Small steps make big things happen.",
        excerpt: "A few thoughts on getting started, even when you’re not quite ready.",
        content: "You don’t need a perfect plan to begin. You need a place to start, a little curiosity, and the patience to keep going when the first version looks nothing like the picture in your head.",
        category: "Getting started",
        published: true,
        publishedAt: new Date("2025-04-18T12:00:00.000Z"),
        readingTime: 4,
        authorId: admin.id,
      },
    }),
    db.post.upsert({
      where: { slug: "make-space-for-wonder" },
      update: {},
      create: {
        slug: "make-space-for-wonder",
        title: "Make a little space for wonder.",
        excerpt: "A creative practice grows from the tiny moments we leave open.",
        content: "A little open space in your day can become a sketch, a sentence, or a question worth following. Let the small experiments count.",
        category: "Creative practice",
        published: true,
        publishedAt: new Date("2025-04-12T12:00:00.000Z"),
        readingTime: 6,
        authorId: editor.id,
      },
    }),
  ]);

  console.info("Seeded admin@creatorhub.dev, editor@creatorhub.dev, viewer@creatorhub.dev, and two posts.");
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await db.$disconnect();
  });
