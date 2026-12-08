
import { useEffect, useState } from "react";

import {
  Newspaper,
  ArrowUpRight,
  MessageCircle,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { getTechNews } from "../../services/techNewsService";

const fallbackArticles = [
  {
    id: "fallback-1",
    title: "Explore the latest discussions in technology",
    url: "https://news.ycombinator.com/",
  },
  {
    id: "fallback-2",
    title: "Discover trending open-source projects",
    url: "https://github.com/trending",
  },
  {
    id: "fallback-3",
    title: "Explore software engineering articles",
    url: "https://dev.to/",
  },
];

function TechNews() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFallback, setIsFallback] = useState(false);
  const [page, setPage] = useState(0);

  const articlesPerPage = 3;

  const totalPages = Math.ceil(
    articles.length / articlesPerPage
  );

  // Fetch live news
  useEffect(() => {
    const controller = new AbortController();

    let active = true;

    const timeout = setTimeout(() => {
      controller.abort();
    }, 10000);

    const fetchNews = async () => {
      try {
        const news = await getTechNews(controller.signal);

        if (active) {
          setArticles(news);
          setIsFallback(false);
        }
      } catch {
        if (active) {
          setArticles(fallbackArticles);
          setIsFallback(true);
        }
      } finally {
        clearTimeout(timeout);

        if (active) {
          setLoading(false);
        }
      }
    };

    fetchNews();

    return () => {
      active = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  // Rotate articles every 8 seconds
  useEffect(() => {
    if (totalPages <= 1) return;

    const timer = setInterval(() => {
      setPage((previous) => (previous + 1) % totalPages);
    }, 8000);

    return () => clearInterval(timer);
  }, [totalPages]);

  const visibleArticles = articles.slice(
    page * articlesPerPage,
    (page + 1) * articlesPerPage
  );

  const nextPage = () => {
    if (totalPages > 0) {
      setPage((previous) => (previous + 1) % totalPages);
    }
  };

  const previousPage = () => {
    if (totalPages > 0) {
      setPage(
        (previous) =>
          (previous - 1 + totalPages) % totalPages
      );
    }
  };

  return (
    <article className="boot-card boot-news-card">

      {/* Header */}
      <div className="boot-news-header">
        <div className="boot-card-heading">
          <Newspaper size={19} />
          <h2>Tech Pulse</h2>
        </div>

        <span className="boot-news-live">
          <span />
          {loading
            ? "FETCHING"
            : isFallback
            ? "EXPLORE"
            : "LIVE"}
        </span>
      </div>

      <p className="boot-news-subtitle">
        {isFallback
          ? "Recommended technology resources"
          : "Trending stories from Hacker News"}
      </p>

      {/* Loading skeleton */}
      {loading && (
        <div className="boot-news-skeleton">
          {[1, 2, 3].map((item) => (
            <div key={item}>
              <span />
              <span />
            </div>
          ))}
        </div>
      )}

      {/* News articles */}
      {!loading && (
        <div className="boot-news-list">
          {visibleArticles.map((article, index) => (
            <a
              key={article.id}
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="boot-news-article"
            >
              <span className="boot-news-number">
                {String(
                  page * articlesPerPage + index + 1
                ).padStart(2, "0")}
              </span>

              <div className="boot-news-content">
                <h3>{article.title}</h3>

                {!isFallback && (
                  <div className="boot-news-meta">
                    <span>
                      <ArrowUp size={12} />
                      {article.score} points
                    </span>

                    <span>
                      <MessageCircle size={12} />
                      {article.comments}
                    </span>
                  </div>
                )}
              </div>

              <ArrowUpRight
                size={15}
                className="boot-news-arrow"
              />
            </a>
          ))}
        </div>
      )}

      {/* Navigation */}
      <div className="boot-news-footer">
        <a
          href="https://news.ycombinator.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="boot-link"
        >
          View Hacker News
          <ArrowUpRight size={13} />
        </a>

        {!loading && totalPages > 1 && (
          <div className="boot-news-controls">
            <button
              type="button"
              onClick={previousPage}
              aria-label="Previous news"
            >
              <ChevronLeft size={16} />
            </button>

            <span>
              {page + 1}/{totalPages}
            </span>

            <button
              type="button"
              onClick={nextPage}
              aria-label="Next news"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>

    </article>
  );
}

export default TechNews;
