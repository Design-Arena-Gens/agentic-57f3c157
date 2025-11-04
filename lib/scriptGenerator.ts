import { NewsArticle } from './newsService';

export interface VideoScript {
  script: string;
  title: string;
  hashtags: string[];
  thumbnailText: string;
  sourceUrl: string;
}

export function generateScript(articles: NewsArticle[]): VideoScript[] {
  return articles.map(article => {
    // Create engaging script from article
    const script = generateNarration(article);
    const title = generateYouTubeTitle(article);
    const hashtags = generateHashtags(article);
    const thumbnailText = generateThumbnailText(article);

    return {
      script,
      title,
      hashtags,
      thumbnailText,
      sourceUrl: article.url
    };
  });
}

function generateNarration(article: NewsArticle): string {
  const title = article.title;
  const isSpace = /space|nasa|spacex|rocket|mars|moon|asteroid|satellite/i.test(title);
  const isTech = /tech|ai|apple|google|microsoft|meta|tesla|chip|robot/i.test(title);

  let hook = "Did you know? ";
  if (isSpace) {
    hook = "Breaking space news! ";
  } else if (isTech) {
    hook = "Tech alert! ";
  }

  // Create 3-part script: Hook, Content, Call-to-action
  const content = simplifyTitle(title);
  const cta = "Follow TechSpace AI for more updates!";

  return `${hook}${content}. ${cta} Source: ${article.source}`;
}

function simplifyTitle(title: string): string {
  // Remove extra punctuation and make it conversational
  return title
    .replace(/[–—]/g, '-')
    .replace(/\s+/g, ' ')
    .trim();
}

function generateYouTubeTitle(article: NewsArticle): string {
  const title = article.title;

  // Keep it under 70 characters for YouTube
  if (title.length <= 70) {
    return title;
  }

  // Truncate and add ellipsis
  return title.substring(0, 67) + '...';
}

function generateHashtags(article: NewsArticle): string[] {
  const baseHashtags = ['#TechSpaceAI', '#Shorts'];
  const title = article.title.toLowerCase();

  const tags = [];

  // Add relevant hashtags based on content
  if (title.includes('space') || title.includes('nasa') || title.includes('spacex')) {
    tags.push('#Space', '#SpaceExploration');
  }
  if (title.includes('mars')) tags.push('#Mars');
  if (title.includes('moon')) tags.push('#Moon');
  if (title.includes('nasa')) tags.push('#NASA');
  if (title.includes('spacex')) tags.push('#SpaceX');

  if (title.includes('ai') || title.includes('artificial intelligence')) {
    tags.push('#AI', '#ArtificialIntelligence');
  }
  if (title.includes('tech') || title.includes('technology')) {
    tags.push('#Technology', '#Tech');
  }
  if (title.includes('robot')) tags.push('#Robotics');
  if (title.includes('apple')) tags.push('#Apple');
  if (title.includes('google')) tags.push('#Google');
  if (title.includes('tesla')) tags.push('#Tesla');

  // Combine and limit to 10 hashtags
  return [...baseHashtags, ...tags].slice(0, 10);
}

function generateThumbnailText(article: NewsArticle): string {
  const title = article.title;

  // Extract key phrase (first few words or main topic)
  const words = title.split(' ');

  if (words.length <= 4) {
    return title.toUpperCase();
  }

  // Take first 3-4 words that capture the essence
  return words.slice(0, 4).join(' ').toUpperCase();
}

export function estimateReadingTime(script: string): number {
  // Average speaking rate: 150 words per minute
  const words = script.split(/\s+/).length;
  const seconds = (words / 150) * 60;
  return Math.round(seconds);
}
