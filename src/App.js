import { useState } from "react";
import "./App.css";
import SignUp from "./SignupTemp";
import SignIn from "./SignInTemp";
import Dashboard from "./Dashboard.jsx";
import { Routes, Route } from "react-router-dom";

export default function App() {
  const [page, setPage] = useState("signup");

  return (
    <Routes>
      {/* AUTH PAGE */}
      <Route
        path="/"
        element={
          <div className="form-container">
            <div className="switch">
              <button
                type="button"
                className={page === "signup" ? "active" : ""}
                onClick={() => setPage("signup")}
              >
                Sign Up
              </button>

              <button
                type="button"
                className={page === "signin" ? "active" : ""}
                onClick={() => setPage("signin")}
              >
                Sign In
              </button>
            </div>

            {page === "signup" ? <SignUp /> : <SignIn />}

            <footer>@ Hurry up</footer>
          </div>
        }
      />

      {/* DASHBOARD PAGE */}
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}
