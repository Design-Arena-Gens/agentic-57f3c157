import axios from 'axios';
import * as cheerio from 'cheerio';

export interface NewsArticle {
  title: string;
  url: string;
  source: string;
  publishedAt: string;
  snippet: string;
}

export async function fetchTechSpaceNews(): Promise<NewsArticle[]> {
  const articles: NewsArticle[] = [];

  try {
    // Fetch Google News RSS feed for technology
    const techResponse = await axios.get(
      'https://news.google.com/rss/search?q=technology+OR+tech+when:1d&hl=en-US&gl=US&ceid=US:en',
      { timeout: 10000 }
    );

    const tech$ = cheerio.load(techResponse.data, { xmlMode: true });

    tech$('item').slice(0, 5).each((_, element) => {
      const title = tech$(element).find('title').text();
      const link = tech$(element).find('link').text();
      const pubDate = tech$(element).find('pubDate').text();
      const description = tech$(element).find('description').text();
      const source = tech$(element).find('source').text() || 'Google News';

      if (title && link) {
        articles.push({
          title,
          url: link,
          source,
          publishedAt: pubDate,
          snippet: description || title
        });
      }
    });

    // Fetch Google News RSS feed for space exploration
    const spaceResponse = await axios.get(
      'https://news.google.com/rss/search?q=space+exploration+OR+NASA+OR+SpaceX+when:1d&hl=en-US&gl=US&ceid=US:en',
      { timeout: 10000 }
    );

    const space$ = cheerio.load(spaceResponse.data, { xmlMode: true });

    space$('item').slice(0, 5).each((_, element) => {
      const title = space$(element).find('title').text();
      const link = space$(element).find('link').text();
      const pubDate = space$(element).find('pubDate').text();
      const description = space$(element).find('description').text();
      const source = space$(element).find('source').text() || 'Google News';

      if (title && link) {
        articles.push({
          title,
          url: link,
          source,
          publishedAt: pubDate,
          snippet: description || title
        });
      }
    });

    return articles;
  } catch (error) {
    console.error('Error fetching news:', error);
    return [];
  }
}

export function selectTopStories(articles: NewsArticle[], count: number = 3): NewsArticle[] {
  // Sort by date and return most recent
  const sorted = articles.sort((a, b) => {
    const dateA = new Date(a.publishedAt).getTime();
    const dateB = new Date(b.publishedAt).getTime();
    return dateB - dateA;
  });

  return sorted.slice(0, count);
}
