import React, { useState } from "react";
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";

export default function App() {
  const [page, setPage] = useState("login");
  return (
    <div>
      <nav style={{ padding: 12 }}>
        <button onClick={() => setPage("login")} style={{ marginRight: 8 }}>
          Login
        </button>
        <button onClick={() => setPage("profile")}>Profile</button>
      </nav>
      {page === "login" ? <LoginPage /> : <ProfilePage />}
    </div>
  );
}
