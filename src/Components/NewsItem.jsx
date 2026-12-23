
import image from "../assets/newsImages.jpg";

const NewsItem = ({
  title,
  description,
  src,
  url,
  author,
  publishedAt,
}) => {
  const formattedDate = publishedAt
    ? new Date(publishedAt).toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";

  return (
    <article className="news-card">
      <div className="news-image-wrapper">
        <img
          src={src || image}
          className="news-image"
          alt={title || "News article"}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = image;
          }}
        />
      </div>

      <div className="news-card-body">
        <div className="news-meta">
          <span className="news-source">
            {author || "News"}
          </span>
          {formattedDate && <span>{formattedDate}</span>}
        </div>

        <h2 className="news-title">
          {title || "Untitled Article"}
        </h2>

        <p className="news-description">
          {description || "No description available for this article."}
        </p>

        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="read-more"
          >
            Read Full Story <span>→</span>
          </a>
        )}
      </div>
    </article>
  );
};

export default NewsItem;
