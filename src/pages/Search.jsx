import { useState } from "react";
import UserCard from "../components/UserCard";

function Search() {
  const [username, setUsername] = useState("");
  const [userData, setUserData] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!username) return;

    setLoading(true);
    setError("");
    setUserData(null);
    setRepos([]);

    try {
      const userResponse = await fetch(
        `https://api.github.com/users/${username}`
      );

      if (!userResponse.ok) {
        throw new Error("User not found");
      }

      const userData = await userResponse.json();

      const repoResponse = await fetch(
        `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`
      );

      const repoData = await repoResponse.json();

      setUserData(userData);
      setRepos(repoData);
    } catch (err) {
      console.error(err);
      setError("User not found. Please try again.");
    }

    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="page">
      <h1>Developer Profile Dashboard</h1>

      <div className="search-box">
        <label htmlFor="username" className="sr-only">
  Search GitHub Username
</label>

<input
  id="username"
  type="text"
  placeholder="Search GitHub username..."
  value={username}
  onChange={(e) => setUsername(e.target.value)}
  onKeyDown={handleKeyPress}
/>
        <button onClick={handleSearch}>Search</button>
      </div>

      {loading && <div className="loader"></div>}
      {error && <p className="error">{error}</p>}

      {userData && <UserCard user={userData} repos={repos} />}
    </div>
  );
}

export default Search;