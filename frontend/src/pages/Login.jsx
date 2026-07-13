import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login({ setUser }) {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!email || !password) {
      alert("Please fill in all the fields.");
      return;
    }

    const name = email.split("@")[0];

    const loggedInUser = {
      name,
      email,
    };

    setUser(loggedInUser);

    localStorage.setItem(
      "user",
      JSON.stringify(loggedInUser)
    );

    alert("Welcome back, traveler!");

    navigate("/");

  };

  return (
    <div className="container my-5">

      <div className="row justify-content-center">

        <div className="col-md-6">

          <div className="card shadow border-0">

            <div className="card-body p-4">

              <h2 className="text-center fw-bold">
                Welcome Back
              </h2>

              <p className="text-center text-muted mb-4">
                Sign in to continue exploring and sharing your travel stories.
              </p>

              <form onSubmit={handleSubmit}>

                <div className="mb-3">

                  <label className="form-label">
                    Email Address
                  </label>

                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />

                </div>

                <div className="mb-4">

                  <label className="form-label">
                    Password
                  </label>

                  <input
                    type="password"
                    className="form-control"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />

                </div>

                <button
                  className="btn btn-success w-100"
                  type="submit"
                >
                  Login
                </button>

              </form>

              <p className="text-center mt-4">
                New to Mountain Trails?{" "}
                <Link to="/signup">
                  Create an account
                </Link>
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;