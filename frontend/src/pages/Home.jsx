import { Link } from "react-router-dom";
import BlogCard from "../components/BlogCard";

function Home({ blogs }) {

  const latestBlogs = blogs.slice(0, 3);

  return (
    <>
      {/* Hero Section */}
      <section className="hero-section text-white py-5">

        <div className="container text-center">

          <h1 className="display-3 fw-bold text-dark">
           Travel Beyond Limits
          </h1>

          <p className="lead mt-3">
            Follow unforgettable trails, peaceful mountain escapes, and real
            travel experiences that inspire your next adventure.
          </p>

          <Link
            to="/blogs"
            className="btn btn-success btn-lg mt-3"
          >
            Start Exploring
          </Link>

        </div>

      </section>

      {/* About */}
      <section className="container py-5">

        <h2 className="text-center mb-5">
          Why Mountain Trails?
        </h2>

        <div className="row">

          <div className="col-md-4 mb-4">

            <div className="card shadow h-100 border-0">

              <div className="card-body text-center">

                <h4>Real Stories</h4>

                <p>
                  Every article is written like a personal journey, sharing
                  memorable moments instead of just travel information.
                </p>

              </div>

            </div>

          </div>

          <div className="col-md-4 mb-4">

            <div className="card shadow h-100 border-0">

              <div className="card-body text-center">

                <h4>Hidden Trails</h4>

                <p>
                  Discover quiet forests, scenic mountain paths, peaceful lakes,
                  and destinations beyond the usual tourist spots.
                </p>

              </div>

            </div>

          </div>

          <div className="col-md-4 mb-4">

            <div className="card shadow h-100 border-0">

              <div className="card-body text-center">

                <h4>Inspire Adventure</h4>

                <p>
                  Let every story encourage you to explore nature, embrace new
                  experiences, and create unforgettable memories.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* Latest Stories */}
      <section className="container py-5">

        <h2 className="text-center mb-5">
          Stories from the Trail
        </h2>

        <div className="row">

          {latestBlogs.map((blog) => (

            <div
              className="col-lg-4 col-md-6 mb-4"
              key={blog.id}
            >
              <BlogCard blog={blog} />
            </div>

          ))}

        </div>

      </section>

    </>
  );
}

export default Home;