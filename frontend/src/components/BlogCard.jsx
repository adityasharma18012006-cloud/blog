import { Link } from "react-router-dom";

function BlogCard({ blog }) {
  return (
    <div className="card h-100 shadow border-0">

      <img
        src={blog.image}
        className="card-img-top"
        alt={blog.title}
        style={{ height: "220px", objectFit: "cover" }}
      />

      <div className="card-body d-flex flex-column">

        <small className="text-muted mb-2">
          By {blog.author} • {blog.date}
        </small>

        <h5 className="card-title fw-bold">
          {blog.title}
        </h5>

        <p className="card-text flex-grow-1">
          {blog.description}
        </p>

        <Link
          to={`/blog/${blog.id}`}
          className="btn btn-success mt-auto"
        >
          Read Story
        </Link>

      </div>

    </div>
  );
}

export default BlogCard;