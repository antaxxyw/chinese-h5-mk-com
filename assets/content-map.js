// assets/content-map.js
// Site content partition, keyword tags, and search filter utilities

const siteConfig = {
  baseUrl: 'https://chinese-h5-mk.com',
  keywords: ['mk体育', '体育新闻', '赛事直播', '比分查询'],
  defaultLang: 'zh-CN'
};

const contentPartitions = [
  {
    id: 'sports-news',
    label: '体育新闻',
    tags: ['mk体育', '篮球', '足球', '网球', '综合体育'],
    articles: [
      { title: 'NBA季后赛前瞻', url: '/news/nba-playoffs', date: '2025-03-01' },
      { title: '中超联赛最新战报', url: '/news/csl-update', date: '2025-02-28' },
      { title: '网球大满贯赛事回顾', url: '/news/tennis-grand-slam', date: '2025-02-25' }
    ]
  },
  {
    id: 'live-scores',
    label: '实时比分',
    tags: ['mk体育', '比分直播', '篮球比分', '足球比分'],
    matches: [
      { teamA: '湖人', teamB: '勇士', score: '102-98', status: '已结束' },
      { teamA: '皇马', teamB: '巴萨', score: '2-1', status: '进行中' }
    ]
  },
  {
    id: 'events',
    label: '热门赛事',
    tags: ['mk体育', '赛事预告', '奥运', '世界杯'],
    upcoming: [
      { name: '2025年世锦赛', date: '2025-06-15', location: '北京' },
      { name: '亚洲杯预选赛', date: '2025-04-20', location: '上海' }
    ]
  }
];

function normalizeKeyword(keyword) {
  return keyword.toLowerCase().replace(/\s+/g, '');
}

function searchContent(query, partitions = contentPartitions) {
  const normalizedQuery = normalizeKeyword(query);
  if (!normalizedQuery) return [];

  const results = [];

  partitions.forEach(partition => {
    const matchedTags = partition.tags.filter(tag =>
      normalizeKeyword(tag).includes(normalizedQuery)
    );

    if (matchedTags.length > 0) {
      results.push({
        partitionId: partition.id,
        partitionLabel: partition.label,
        matchedTags,
        articles: partition.articles || [],
        matches: partition.matches || [],
        upcoming: partition.upcoming || []
      });
    }
  });

  return results;
}

function filterByKeyword(keyword, data = contentPartitions) {
  const normalizedKeyword = normalizeKeyword(keyword);
  if (!normalizedKeyword) return [];

  return data
    .filter(partition =>
      partition.tags.some(tag => normalizeKeyword(tag).includes(normalizedKeyword))
    )
    .map(partition => ({
      label: partition.label,
      articles: (partition.articles || []).filter(article =>
        normalizeKeyword(article.title).includes(normalizedKeyword)
      ),
      matches: (partition.matches || []).filter(match =>
        normalizeKeyword(match.teamA + match.teamB).includes(normalizedKeyword)
      ),
      upcoming: (partition.upcoming || []).filter(event =>
        normalizeKeyword(event.name).includes(normalizedKeyword)
      )
    }));
}

// Simple demo usage (uncomment to test in Node.js or browser console)
// console.log(searchContent('mk体育'));
// console.log(filterByKeyword('篮球'));

export { siteConfig, contentPartitions, searchContent, filterByKeyword };