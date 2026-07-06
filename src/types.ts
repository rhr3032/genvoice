export interface Comment {
  id: string;
  author: string;
  authorImage: string;
  date: string;
  content: string;
  replies?: Comment[];
  rating?: number; // Optional 1-5 rating or utility feedback
}

export interface Article {
  id: string;
  title: string;
  category: 'Culture' | 'Fashion' | 'Featured' | 'Food' | 'Healthy Living' | 'Technology' | 'Sport' | 'Music' | 'Politics' | 'Entertainment' | 'Business';
  author: string;
  authorRole?: string;
  authorImage: string;
  date: string;
  readTime: string; // e.g. "20 Mins"
  content: string[]; // Array of paragraphs for realistic formatting
  image: string;
  imageAlt: string;
  views: number;
  commentsCount: number;
  bookmarks: number;
  tags: string[];
  comments: Comment[];
  likes?: number;
  subtitle?: string;
  pullQuote?: string;
}

export interface Author {
  id: string;
  name: string;
  avatar: string;
  role: string;
  followers: string; // e.g. "27 post" or "12k"
  articlesCount: number;
  isFollowing?: boolean;
}

export interface StandingsRow {
  rank: number;
  club: string;
  gp: number;
  w: number;
  d: number;
  l: number;
  f: number;
  a: number;
  gd: number;
  pts: number;
  logo: string;
}

export interface WeatherCity {
  name: string;
  temp: number;
  condition: string;
  humidity: number;
  windSpeed: string;
  time: string;
  bgGradient: string;
}

export interface VideoItem {
  id: string;
  title: string;
  thumbnail: string;
  videoUrl: string;
  duration: string;
  category: string;
}
