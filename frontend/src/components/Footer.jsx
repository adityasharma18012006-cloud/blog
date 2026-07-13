import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-dark text-white mt-5 py-5">

      <div className="container">

        <div className="row">

          <div className="col-md-4 mb-4">

            <h4 className="fw-bold">
              Mountain Trails
            </h4>

            <p>
              Mountain Trails is a travel storytelling platform where every
              journey becomes a memory worth sharing. Discover peaceful
              landscapes, hidden paths, and inspiring adventures.
            </p>

          </div>

          <div className="col-md-4 mb-4">

            <h5 className="fw-bold">
              Explore
            </h5>

            <ul className="list-unstyled">

              <li className="mb-2">
                <Link
                  className="text-white text-decoration-none"
                  to="/"
                >
                  Home
                </Link>
              </li>

              <li className="mb-2">
                <Link
                  className="text-white text-decoration-none"
                  to="/blogs"
                >
                  Stories
                </Link>
              </li>

              <li>
                <Link
                  className="text-white text-decoration-none"
                  to="/create-blog"
                >
                  Write Story
                </Link>
              </li>

            </ul>

          </div>

          <div className="col-md-4 mb-4">

            <h5 className="fw-bold">
              Contact
            </h5>

            <p>Email : hello@mountaintrails.com</p>

            <p>Follow your next adventure with us.</p>

          </div>

        </div>

        <hr className="border-light" />

        <p className="text-center mb-0">
          © 2026 Mountain Trails. Every Journey Has a Story Worth Sharing.
        </p>

      </div>

    </footer>
  );
}

export default Footer;