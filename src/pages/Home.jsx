import { Link } from 'react-router-dom';
import { useBlog } from '../hooks/useBlog';
import './Home.css';

export const Home = () => {
  const { posts, loading } = useBlog();

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="home-container">
      <div className="home-header">
        <h1>Latest Blog Posts</h1>
        <p>Discover amazing stories and insights</p>
      </div>

      {posts.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📝</div>
          <h2>No posts yet</h2>
          <p>Be the first to share your thoughts!</p>
        </div>
      ) : (
        <div className="posts-grid">
          {posts.map((post) => (
            <Link to={`/post/${post.id}`} key={post.id} className="post-card">
              <div className="post-image">
                <div className="post-image-placeholder">
                  {post.title.charAt(0).toUpperCase()}
                </div>
              </div>
              <div className="post-content">
                <h2 className="post-title">{post.title}</h2>
                <p className="post-excerpt">
                  {post.content.length > 150 
                    ? `${post.content.substring(0, 150)}...` 
                    : post.content}
                </p>
                <div className="post-meta">
                  <span className="post-author">👤 {post.authorName}</span>
                  <span className="post-date">
                    {new Date(post.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

