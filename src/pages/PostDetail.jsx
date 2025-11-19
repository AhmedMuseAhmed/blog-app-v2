import { useParams, Link, useNavigate } from 'react-router-dom';
import { useBlog } from '../hooks/useBlog';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import './PostDetail.css';

export const PostDetail = () => {
  const { id } = useParams();
  const { getPost, deletePost } = useBlog();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const post = getPost(id);

  if (!post) {
    return (
      <div className="post-detail-container">
        <div className="not-found">
          <h2>Post not found</h2>
          <Link to="/" className="back-link">
            ← Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const isOwner = user && user.id === post.authorId;

  const handleDelete = async () => {
    setLoading(true);
    try {
      await deletePost(id);
      navigate('/');
    } catch (error) {
      alert(error.message);
      setLoading(false);
    }
    setShowConfirm(false);
  };

  return (
    <div className="post-detail-container">
      <div className="post-detail">
        <Link to="/" className="back-link">
          ← Back to Home
        </Link>

        <article className="post-article">
          <header className="post-header">
            <h1 className="post-title">{post.title}</h1>
            <div className="post-meta-detail">
              <span className="post-author-detail">👤 {post.authorName}</span>
              <span className="post-date-detail">
                {new Date(post.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
            </div>
          </header>

          <div className="post-content-detail">
            <p>{post.content}</p>
          </div>

          {isOwner && (
            <div className="post-actions">
              <Link to={`/edit/${id}`} className="edit-button">
                ✏️ Edit Post
              </Link>
              <button
                onClick={() => setShowConfirm(true)}
                className="delete-button"
                disabled={loading}
              >
                🗑️ Delete Post
              </button>
            </div>
          )}
        </article>

        {showConfirm && (
          <div className="modal-overlay" onClick={() => setShowConfirm(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h3>Delete Post?</h3>
              <p>Are you sure you want to delete this post? This action cannot be undone.</p>
              <div className="modal-actions">
                <button
                  onClick={handleDelete}
                  className="confirm-delete-button"
                  disabled={loading}
                >
                  {loading ? 'Deleting...' : 'Delete'}
                </button>
                <button
                  onClick={() => setShowConfirm(false)}
                  className="cancel-button"
                  disabled={loading}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

