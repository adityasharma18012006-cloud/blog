import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateBlog({ addBlog, user }) {

  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!user) {
      alert("Please login to share your story.");
      navigate("/login");
      return;
    }

    if (
      !title ||
      !author ||
      !category ||
      !description ||
      !content
    ) {
      alert("Please complete all the required fields.");
      return;
    }

    addBlog({
      title,
      author,
      category,
      image:
        image ||
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800",
      description,
      content,
    });

    alert("Your travel story has been published!");

    setTitle("");
    setAuthor("");
    setCategory("");
    setImage("");
    setDescription("");
    setContent("");

    navigate("/blogs");
  };

  return (
    <div className="container my-5">

      <div className="row justify-content-center">

        <div className="col-lg-8">

          <div className="card shadow border-0">

            <div className="card-body p-4">

              <h2 className="text-center fw-bold mb-4">
                Share Your Story
              </h2>

              <p className="text-center text-muted mb-4">
                Inspire others by sharing your unforgettable travel experience.
              </p>

              <form onSubmit={handleSubmit}>

                <div className="mb-3">
                  <label className="form-label">Story Title</label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your story title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Traveler Name</label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your name"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Journey Type</label>

                  <select
                    className="form-select"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    <option value="">Choose a category</option>
                    <option>Mountain Escape</option>
                    <option>Forest Trail</option>
                    <option>Road Trip</option>
                    <option>Camping</option>
                    <option>Hidden Village</option>
                    <option>Nature Walk</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Cover Image URL
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Paste image URL (optional)"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Short Introduction
                  </label>

                  <textarea
                    className="form-control"
                    rows="3"
                    placeholder="Write a short introduction..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Your Story
                  </label>

                  <textarea
                    className="form-control"
                    rows="8"
                    placeholder="Share your complete travel experience..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                  />
                </div>

                <button
                  className="btn btn-success w-100"
                  type="submit"
                >
                  Publish Story
                </button>

              </form>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default CreateBlog;