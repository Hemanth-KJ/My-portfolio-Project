
const BASE_URL =
  "https://hacker-news.firebaseio.com/v0";

const CACHE_KEY = "portfolio_tech_news";

const CACHE_DURATION = 10 * 60 * 1000;

async function fetchJSON(url, signal) {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error("Failed to fetch technology news");
  }

  return response.json();
}

export async function getTechNews(signal) {
  // Check session cache
  try {
    const cached = sessionStorage.getItem(CACHE_KEY);

    if (cached) {
      const { timestamp, articles } = JSON.parse(cached);

      if (
        Date.now() - timestamp < CACHE_DURATION &&
        Array.isArray(articles) &&
        articles.length > 0
      ) {
        return articles;
      }
    }
  } catch {
    // Continue if browser storage is unavailable
  }

  // Fetch top story IDs
  const storyIds = await fetchJSON(
    `${BASE_URL}/topstories.json`,
    signal
  );

  // Fetch first 12 stories in parallel
  const results = await Promise.allSettled(
    storyIds.slice(0, 12).map((id) =>
      fetchJSON(`${BASE_URL}/item/${id}.json`, signal)
    )
  );

  const articles = results
    .filter((result) => result.status === "fulfilled")
    .map((result) => result.value)
    .filter(
      (story) =>
        story &&
        story.title &&
        !story.deleted &&
        !story.dead
    )
    .map((story) => ({
      id: story.id,
      title: story.title,
      url: story.url || 
        `https://news.ycombinator.com/item?id=${story.id}`,
      score: story.score || 0,
      comments: story.descendants || 0,
      author: story.by,
      time: story.time,
    }));

  if (!articles.length) {
    throw new Error("No news articles available");
  }

  // Cache for 10 minutes
  try {
    sessionStorage.setItem(
      CACHE_KEY,
      JSON.stringify({
        timestamp: Date.now(),
        articles,
      })
    );
  } catch {
    // News remains available without caching
  }

  return articles;
}
