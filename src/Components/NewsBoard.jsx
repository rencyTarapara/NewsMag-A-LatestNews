
import { useEffect, useState } from "react";
import NewsItem from "./NewsItem";

const NewsBoard = ({ category }) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchNews = async () => {
      setLoading(true);
      setError("");

      const apiKey = import.meta.env.VITE_API_KEY;

      if (!apiKey) {
        setError("API key is missing. Please check your .env file.");
        setLoading(false);
        return;
      }

      const url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${apiKey}`;

      try {
        const response = await fetch(url, {
          signal: controller.signal,
        });

        const data = await response.json();

        if (!response.ok || data.status !== "ok") {
          throw new Error(data.message || "Unable to fetch news.");
        }

        setArticles(data.articles || []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchNews();

    return () => controller.abort();
  }, [category]);

  return (
    <main className="news-container">
      <div className="section-heading">
        <div>
          <p className="section-label">STAY INFORMED</p>
          <h1>
            Latest <span>News</span>
          </h1>
          <p className="section-description">
            Discover the latest stories and updates from around the world.
          </p>
        </div>
      </div>

      {loading && (
        <div className="status-message">
          <div className="loader"></div>
          <p>Loading latest news...</p>
        </div>
      )}

      {!loading && error && (
        <div className="status-message error-message">
          <h3>Unable to load news</h3>
          <p>{error}</p>
        </div>
      )}

      {!loading && !error && articles.length === 0 && (
        <div className="status-message">
          <h3>No articles found</h3>
          <p>Try selecting another category.</p>
        </div>
      )}

      {!loading && !error && articles.length > 0 && (
        <>
          <div className="results-info">
            Showing {articles.length} articles
          </div>

          <div className="news-grid">
            {articles.map((news) => (
              <NewsItem
                key={news.url}
                title={news.title}
                description={news.description}
                src={news.urlToImage}
                url={news.url}
                author={news.source?.name}
                publishedAt={news.publishedAt}
              />
            ))}
          </div>
        </>
      )}
    </main>
  );
};

export default NewsBoard;
