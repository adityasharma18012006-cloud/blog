import { useState } from "react";
import BlogCard from "../components/BlogCard";

function AllBlogs({ blogs }) {

  const [search, setSearch] = useState("");

  const filteredBlogs = blogs.filter((blog) =>
    blog.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container my-5">

      <div className="text-center mb-5">

        <h1 className="fw-bold">
          Stories from the Trail
        </h1>

        <p className="text-muted">
          Discover inspiring journeys, peaceful landscapes, and unforgettable adventures.
        </p>

      </div>

      <div className="mb-5">

        <input
          type="text"
          className="form-control form-control-lg"
          placeholder="Search a travel story..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      {filteredBlogs.length === 0 ? (

        <div className="alert alert-warning text-center">
          No travel stories found.
        </div>

      ) : (

        <div className="row">

          {filteredBlogs.map((blog) => (

            <div
              className="col-lg-4 col-md-6 mb-4"
              key={blog.id}
            >
              <BlogCard blog={blog} />
            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default AllBlogs;