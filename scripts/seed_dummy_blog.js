import db from '../src/config/database.js';

const dummyBlog = {
  title: 'How We Built a Scalable Digital Platform for Growing Businesses',
  slug: 'how-we-built-a-scalable-digital-platform-for-growing-businesses',
  content: `In this article, we break down how our team approaches scalable web applications from planning to delivery.

We focus on reusable design systems, clean architecture, and predictable deployment workflows so businesses can grow without rebuilding their stack every few months.

Key takeaways:
- Start with a flexible component system
- Keep content and data dynamic from day one
- Use strong validation and clear API contracts
- Design admin tools that make updates easy for non-technical users

This is a sample blog entry intended to help test the public blog page and the admin CRUD workflow. You can update the title, excerpt, tags, category, or cover image from the admin panel and immediately see how the frontend responds.`,
  excerpt: 'A sample blog post for testing the public blog page and the admin CRUD workflow with a realistic published article.',
  author: 'NextGen CodeX',
  coverImage: '/Projects/1.png',
  category: 'Technology',
  tags: ['Next.js', 'Admin Panel', 'CRUD', 'Web Development'],
  featured: true,
  status: 'published',
  publishedAt: new Date().toISOString().slice(0, 19).replace('T', ' '),
  metaTitle: 'Scalable Digital Platform for Growing Businesses',
  metaDescription: 'Sample published blog post used to test the public blog page and admin CRUD flow.',
  readTime: 5,
  videoUrl: null,
};

async function seedDummyBlog() {
  try {
    await db.query('DELETE FROM blogs WHERE slug = ?', [dummyBlog.slug]);

    const insertQuery = `
      INSERT INTO blogs (
        title, slug, content, excerpt, author, cover_image, category, tags,
        featured, status, published_at, meta_title, meta_description, read_time, video_url,
        created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
    `;

    await db.query(insertQuery, [
      dummyBlog.title,
      dummyBlog.slug,
      dummyBlog.content,
      dummyBlog.excerpt,
      dummyBlog.author,
      dummyBlog.coverImage,
      dummyBlog.category,
      JSON.stringify(dummyBlog.tags),
      dummyBlog.featured,
      dummyBlog.status,
      dummyBlog.publishedAt,
      dummyBlog.metaTitle,
      dummyBlog.metaDescription,
      dummyBlog.readTime,
      dummyBlog.videoUrl,
    ]);

    console.log(`Inserted blog: ${dummyBlog.title}`);
    process.exit(0);
  } catch (error) {
    console.error('Error seeding dummy blog:', error);
    process.exit(1);
  }
}

seedDummyBlog();
