import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AllBlogs from "./pages/AllBlogs";
import BlogDetails from "./pages/BlogDetails";
import CreateBlog from "./pages/CreateBlog";
import NotFound from "./pages/NotFound";

// Blog Data
// Blog Data
import blogData from "./data/blogData";

function App() {

  const [blogs, setBlogs] = useState(blogData);
  const [user, setUser] = useState(null);

  useEffect(() => {

    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

  }, []);

  const addBlog = (blog) => {

    const newBlog = {
      ...blog,
      id: Date.now(),
      email: user ? user.email : "",
    };

    setBlogs([newBlog, ...blogs]);

  };

  return (
    <>
      <Navbar
        user={user}
        setUser={setUser}
      />

      <Routes>

        <Route
          path="/"
          element={
            <Home blogs={blogs} />
          }
        />

        <Route
          path="/login"
          element={
            <Login setUser={setUser} />
          }
        />

        <Route
          path="/signup"
          element={<Signup />}
        />

        <Route
          path="/blogs"
          element={
            <AllBlogs blogs={blogs} />
          }
        />

        <Route
          path="/blog/:id"
          element={
            <BlogDetails blogs={blogs} />
          }
        />

        <Route
          path="/create-blog"
          element={
            <CreateBlog
              addBlog={addBlog}
              user={user}
            />
          }
        />

        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>

      <Footer />

    </>
  );
}

export default App;