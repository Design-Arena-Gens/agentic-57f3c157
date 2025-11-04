# 🚀 TechSpace AI - Autonomous News Curator

An AI-powered news curator that automatically finds and summarizes the latest technology and space news from Google News, then creates ready-to-use YouTube Shorts scripts.

## 🌟 Features

- **Autonomous News Fetching**: Automatically scrapes Google News RSS feeds for tech and space topics from the past 24 hours
- **Smart Curation**: Selects top 1-3 trending stories using intelligent algorithms
- **Script Generation**: Creates engaging 60-second YouTube Shorts scripts in "Did you know?" style
- **YouTube-Ready Output**: Generates titles, hashtags, and thumbnail text automatically
- **Auto-Refresh**: Optional 5-minute auto-refresh to stay current
- **Source Attribution**: Every story includes proper Google News citation

## 🎯 How It Works

1. **Fetch**: Queries Google News for latest tech & space articles (past 24 hours)
2. **Select**: Chooses 1-3 most recent and relevant stories
3. **Generate**: Creates engaging narration scripts under 60 seconds
4. **Package**: Outputs complete YouTube Short package with:
   - Catchy title (optimized for YouTube)
   - Full script for voice-over
   - Relevant hashtags
   - Thumbnail text suggestions
   - Source URLs

## 🚀 Live Demo

**Production URL**: https://agentic-57f3c157.vercel.app

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (React)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **RSS Parsing**: Cheerio
- **HTTP Client**: Axios
- **Deployment**: Vercel

## 📁 Project Structure

```
├── app/
│   ├── api/
│   │   ├── generate/route.ts    # Main content generation API
│   │   └── thumbnail/route.ts    # Thumbnail generation API
│   ├── page.tsx                  # Main UI
│   ├── layout.tsx
│   └── globals.css
├── lib/
│   ├── newsService.ts            # Google News RSS fetching
│   ├── scriptGenerator.ts        # YouTube script generation
│   └── thumbnailGenerator.ts     # SVG thumbnail creation
└── package.json
```

## 🎬 Script Format

Each generated script follows this structure:

**Hook** → **Content** → **Call-to-Action** → **Source**

Example:
```
Breaking space news! SpaceX successfully launches Starship on its sixth test flight. 
Follow TechSpace AI for more updates! Source: SpaceNews
```

## 🏷️ Hashtag Generation

Automatically generates relevant hashtags based on content:
- Base: #TechSpaceAI #Shorts
- Dynamic: #Space, #NASA, #SpaceX, #AI, #Technology, etc.

## ⏱️ Duration Estimation

Scripts are optimized for ~60 seconds:
- Average speaking rate: 150 words/minute
- Auto-calculated reading time for each script

## 📊 API Endpoints

### GET `/api/generate`
Fetches latest news and generates YouTube Shorts scripts.

**Response**:
```json
{
  "success": true,
  "count": 3,
  "scripts": [
    {
      "script": "Breaking space news!...",
      "title": "SpaceX Launches Starship",
      "hashtags": ["#TechSpaceAI", "#Space"],
      "thumbnailText": "SPACEX LAUNCHES STARSHIP",
      "sourceUrl": "https://...",
      "estimatedDuration": 45,
      "article": { ... }
    }
  ],
  "generatedAt": "2025-11-04T07:29:10.000Z"
}
```

### POST `/api/thumbnail`
Generates SVG thumbnails (9:16 format for YouTube Shorts).

**Request**:
```json
{
  "text": "BREAKING NEWS",
  "isSpace": true
}
```

## 🎨 Features

- Clean, modern UI with gradient backgrounds
- Responsive design for all devices
- Auto-refresh capability
- Downloadable script files
- Real-time status updates
- Source attribution for transparency

## 🔒 Content Policy

- Uses only publicly available Google News RSS feeds
- Properly attributes all sources
- No authentication required
- Worldwide news coverage
- 24-hour rolling window

## 📝 Usage Tips

1. Click "Generate Content" to fetch latest news
2. Enable "Auto-refresh" for continuous updates
3. Download scripts for offline use
4. Click source URLs to read full articles
5. Use generated hashtags for better reach

## 🎯 YouTube Shorts Optimization

- Scripts optimized for <60 seconds
- Vertical format (9:16) thumbnails
- Engaging "hook" style openings
- Clear call-to-actions
- Trending hashtags

## 🌍 News Sources

- Google News RSS (Technology)
- Google News RSS (Space Exploration)
- Filters: Past 24 hours, Worldwide, English

## 📈 Future Enhancements

- [ ] Voice-over generation
- [ ] Video compilation
- [ ] Multiple language support
- [ ] Custom topic selection
- [ ] Analytics dashboard
- [ ] Social media integration

## 📄 License

MIT License - Feel free to use for your own projects!

## 🤝 Contributing

This is an autonomous AI project. Contributions welcome!

---

**Built with ❤️ by TechSpace AI**

Autonomous • Educational • Transparent
