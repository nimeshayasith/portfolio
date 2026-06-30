const express = require('express');
const router = express.Router();
const Parser = require('rss-parser');
const NodeCache = require('node-cache');

const parser = new Parser({
  customFields: {
    item: [
      ['media:content', 'mediaContent', { keepArray: false }],
      ['media:thumbnail', 'mediaThumbnail', { keepArray: false }],
      ['content:encoded', 'contentEncoded'],
    ],
  },
});

// Cache for 5 minutes (300 seconds)
const cache = new NodeCache({ stdTTL: 300, checkperiod: 60 });
const CACHE_KEY = 'medium_posts';

/**
 * Extract the first image URL from HTML content
 */
function extractThumbnail(item) {
  // Try media:content first
  if (item.mediaContent && item.mediaContent.$ && item.mediaContent.$.url) {
    return item.mediaContent.$.url;
  }
  // Try media:thumbnail
  if (item.mediaThumbnail && item.mediaThumbnail.$ && item.mediaThumbnail.$.url) {
    return item.mediaThumbnail.$.url;
  }
  // Extract from content:encoded HTML
  const html = item.contentEncoded || item.content || '';
  const imgRegex = /<img[^>]+src=["']([^"']+)["']/gi;
  let match;
  while ((match = imgRegex.exec(html)) !== null) {
    const src = match[1];
    // Ignore tracking pixels
    if (!src.includes('stat?event') && !src.includes('width="1"')) {
      return src;
    }
  }
  return null;
}

/**
 * Strip HTML tags and extract plain text summary (first 2-3 sentences)
 */
function extractSummary(html, maxChars = 240) {
  const text = html
    .replace(/<figure[^>]*>[\s\S]*?<\/figure>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#\d+;/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (text.length <= maxChars) return text;

  // Cut at sentence boundary
  const cut = text.substring(0, maxChars);
  const lastDot = Math.max(
    cut.lastIndexOf('. '),
    cut.lastIndexOf('! '),
    cut.lastIndexOf('? ')
  );
  return lastDot > 80 ? cut.substring(0, lastDot + 1) : cut + '…';
}

/**
 * Estimate reading time: avg 200 words/min
 */
function estimateReadTime(html) {
  const text = html.replace(/<[^>]+>/g, ' ');
  const wordCount = text.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(wordCount / 200));
}

/**
 * GET /api/medium/posts
 * Returns cached Medium articles for MEDIUM_USERNAME
 */
router.get('/posts', async (req, res) => {
  try {
    // Check cache first
    const cached = cache.get(CACHE_KEY);
    if (cached) {
      return res.json({ ...cached, cached: true });
    }

    const username = process.env.MEDIUM_USERNAME || 'nimeshayasith';
    const feedUrl = `https://medium.com/feed/@${username}`;

    let feed;
    try {
      feed = await parser.parseURL(feedUrl);
    } catch (feedErr) {
      console.error('RSS parse error:', feedErr.message);
      return res.status(502).json({ error: 'Failed to fetch Medium feed', message: feedErr.message });
    }

    // Author info from feed metadata
    const author = {
      name: feed.title ? feed.title.replace(/\s*[-–]\s*Medium$/, '').trim() : username,
      profileUrl: `https://medium.com/@${username}`,
      bio: feed.description || 'Writer on Medium',
      avatar: `https://miro.medium.com/v2/resize:fill:88:88/1*${username}_avatar.jpeg`,
      // Use DiceBear as avatar fallback — always works
      avatarFallback: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(username)}&backgroundColor=cefe08&textColor=111111`,
      totalArticles: feed.items ? feed.items.length : 0,
    };

    const articles = (feed.items || []).map((item, index) => {
      const html = item.contentEncoded || item.content || '';
      const thumbnail = extractThumbnail(item);
      const summary = extractSummary(html);
      const readTime = estimateReadTime(html);
      const tags = (item.categories || []).slice(0, 6);

      return {
        id: item.guid || item.link || `article-${index}`,
        title: item.title || 'Untitled',
        pubDate: item.pubDate || item.isoDate || new Date().toISOString(),
        link: item.link || `https://medium.com/@${username}`,
        thumbnail,
        summary,
        readTime,
        tags,
        // Popularity proxy: inverse of index (first = most recent = higher score)
        popularityScore: (feed.items.length - index) * 10 + readTime,
      };
    });

    const result = { articles, author, fetchedAt: new Date().toISOString() };
    cache.set(CACHE_KEY, result);

    return res.json({ ...result, cached: false });
  } catch (err) {
    console.error('Medium route error:', err);
    return res.status(500).json({ error: 'Internal server error', message: err.message });
  }
});

module.exports = router;
