import { useParams, Link } from "react-router-dom";

function BlogDetails({ blogs }) {

  const { id } = useParams();

  const blog = blogs.find(
    (item) => item.id === Number(id)
  );

  if (!blog) {
    return (
      <div className="container text-center my-5">

        <h2 className="fw-bold">Story Not Found</h2>

        <p className="text-muted">
          The story you're looking for doesn't exist.
        </p>

        <Link
          to="/blogs"
          className="btn btn-success mt-3"
        >
          Explore Stories
        </Link>

      </div>
    );
  }

  return (
    <div className="container my-5">

      <div className="card shadow border-0">

        <img
          src={blog.image}
          alt={blog.title}
          className="card-img-top"
          style={{
            height: "500px",
            objectFit: "cover",
          }}
        />

        <div className="card-body p-4">

          <span className="badge bg-success mb-3">
            {blog.category}
          </span>

          <h1 className="fw-bold mb-3">
            {blog.title}
          </h1>

          <p className="text-muted">
            By <strong>{blog.author}</strong> • {blog.date}
          </p>

          <hr />

          <p
            className="fs-5"
            style={{
              textAlign: "justify",
              lineHeight: "1.9",
            }}
          >
            {blog.content || blog.description}
          </p>

          <div className="mt-4">

            <Link
              to="/blogs"
              className="btn btn-success"
            >
              Read Another Story
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}

export default BlogDetails;