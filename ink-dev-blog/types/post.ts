export interface Post {
  slug: string;
  title: string;
  date: string;
  author: string;
  authorAvatar?: string;
  excerpt: string;
  tags: string[];
  readingTime: string;
  featured?: boolean;
  coverImage?: string;
  content: string;
}

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  author: string;
  authorAvatar?: string;
  excerpt: string;
  tags: string[];
  readingTime: string;
  featured?: boolean;
  coverImage?: string;
}
