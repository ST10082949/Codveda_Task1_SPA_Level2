function UserCard({ user, repos }) {
  return (
    <div className="user-card">
      <div className="profile-header">
        <img src={user.avatar_url} alt={user.login} className="avatar" />

        <div>
          <h2>{user.name || user.login}</h2>
          <p className="bio">{user.bio}</p>

          <div className="stats">
            <div>
              <strong>{user.followers}</strong>
              <span>Followers</span>
            </div>
            <div>
              <strong>{user.following}</strong>
              <span>Following</span>
            </div>
            <div>
              <strong>{user.public_repos}</strong>
              <span>Repos</span>
            </div>
          </div>

          <a href={user.html_url} target="_blank" rel="noreferrer">
            View GitHub Profile →
          </a>
        </div>
      </div>

      <div className="repo-section">
        <h3>Recent Repositories</h3>
        <div className="repo-grid">
          {repos.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="repo-card"
            >
              <h4>{repo.name}</h4>
              <p>{repo.description || "No description available"}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default UserCard;