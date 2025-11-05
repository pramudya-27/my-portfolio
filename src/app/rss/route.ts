import { NextResponse } from 'next/server';
import { getAllBlogSummaries } from '@/lib/blog';

export async function GET() {
  const posts = await getAllBlogSummaries();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://daimyo713-portfolio.example.com';

  const items = posts
    .map((post) => `
      <item>
        <title><![CDATA[${post.title}]]></title>
        <link>${siteUrl}/blog/${post.slug}</link>
        <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>
        <guid>${siteUrl}/blog/${post.slug}</guid>
        <description><![CDATA[${post.excerpt}]]></description>
      </item>
    `)
    .join('');

  const xml = `<?xml version="1.0" encoding="UTF-8" ?>
    <rss version="2.0">
      <channel>
        <title>Daimyo713 Portfolio Blog</title>
        <link>${siteUrl}</link>
        <description>Empower Ideas. Automate. Deploy with Confidence.</description>
        ${items}
      </channel>
    </rss>`;

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 's-maxage=3600, stale-while-revalidate'
    }
  });
}
