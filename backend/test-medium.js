const Parser = require('rss-parser');
const parser = new Parser({
  customFields: {
    item: [
      ['media:content', 'mediaContent', { keepArray: false }],
      ['media:thumbnail', 'mediaThumbnail', { keepArray: false }],
      ['content:encoded', 'contentEncoded'],
    ],
  },
});

function extractThumbnail(item) {
  if (item.mediaContent && item.mediaContent.$ && item.mediaContent.$.url) {
    return item.mediaContent.$.url;
  }
  if (item.mediaThumbnail && item.mediaThumbnail.$ && item.mediaThumbnail.$.url) {
    return item.mediaThumbnail.$.url;
  }
  const html = item.contentEncoded || item.content || '';
  
  // Find all images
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

async function test() {
  const feed = await parser.parseURL('https://medium.com/feed/@nimeshayasith');
  feed.items.forEach(item => {
    console.log(item.title);
    console.log(' ->', extractThumbnail(item));
  });
}

test();
