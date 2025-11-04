import { NextRequest, NextResponse } from 'next/server';
import { generateThumbnail } from '@/lib/thumbnailGenerator';

export async function POST(request: NextRequest) {
  try {
    const { text, isSpace } = await request.json();

    if (!text) {
      return NextResponse.json({
        error: 'Text is required',
        success: false
      }, { status: 400 });
    }

    const thumbnail = await generateThumbnail(text, isSpace);

    return new NextResponse(thumbnail, {
      status: 200,
      headers: {
        'Content-Type': 'image/svg+xml',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch (error) {
    console.error('Error generating thumbnail:', error);
    return NextResponse.json({
      error: 'Failed to generate thumbnail',
      success: false
    }, { status: 500 });
  }
}
