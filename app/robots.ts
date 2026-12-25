import { MetadataRoute } from 'next'

const BOT_AGENTS = [
  '*',
  'Googlebot',
  'Google-Extended',
  'Google-InspectionTool',
  'Bingbot',
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-User',
  'Claude-SearchBot',
  'Claude-Web',
  'PerplexityBot',
  'Applebot',
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: BOT_AGENTS.map((userAgent) => ({
      userAgent,
      allow: '/',
    })),
    sitemap: 'https://www.quantalabs.cc/sitemap.xml',
    host: 'https://www.quantalabs.cc',
  }
}
