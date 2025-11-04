import { NextRequest, NextResponse } from 'next/server';
import { fetchTechSpaceNews, selectTopStories } from '@/lib/newsService';
import { generateScript, estimateReadingTime } from '@/lib/scriptGenerator';

export async function GET(request: NextRequest) {
  try {
    // Fetch latest news
    const articles = await fetchTechSpaceNews();

    if (articles.length === 0) {
      return NextResponse.json({
        error: 'No news articles found',
        success: false
      }, { status: 404 });
    }

    // Select top 3 stories
    const topStories = selectTopStories(articles, 3);

    // Generate scripts for each story
    const scripts = generateScript(topStories);

    // Add reading time estimates
    const scriptsWithTiming = scripts.map(script => ({
      ...script,
      estimatedDuration: estimateReadingTime(script.script),
      article: topStories.find(a => a.url === script.sourceUrl)
    }));

    return NextResponse.json({
      success: true,
      count: scriptsWithTiming.length,
      scripts: scriptsWithTiming,
      generatedAt: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error generating content:', error);
    return NextResponse.json({
      error: 'Failed to generate content',
      success: false
    }, { status: 500 });
  }
}

export const dynamic = 'force-dynamic';
