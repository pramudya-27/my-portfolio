export type Project = {
  id: string;
  title: string;
  description: string;
  githubUrl?: string;
  imageUrl?: string;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
};

export type BlogSummary = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  tags: string[];
  publishedAt: string;
  source: 'markdown' | 'database';
};

export type BlogPost = BlogSummary & {
  content: string;
};

export type Note = {
  id: string;
  title: string;
  content: string;
  visibility: 'PUBLIC' | 'PRIVATE';
  createdAt: string;
  updatedAt: string;
};
