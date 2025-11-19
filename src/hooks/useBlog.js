import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

export const useBlog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    loadPosts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadPosts = () => {
    setLoading(true);
    try {
      const storedPosts = JSON.parse(localStorage.getItem('blogPosts') || '[]');
      // Sort by date (newest first)
      const sortedPosts = storedPosts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setPosts(sortedPosts);
    } catch (error) {
      console.error('Error loading posts:', error);
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  const getPost = (id) => {
    const storedPosts = JSON.parse(localStorage.getItem('blogPosts') || '[]');
    return storedPosts.find(post => post.id === id);
  };

  const createPost = (postData) => {
    return new Promise((resolve, reject) => {
      try {
        if (!user) {
          reject(new Error('You must be logged in to create a post'));
          return;
        }
        const storedPosts = JSON.parse(localStorage.getItem('blogPosts') || '[]');
        const newPost = {
          id: Date.now().toString(),
          ...postData,
          authorId: user.id,
          authorName: user.name,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        
        storedPosts.push(newPost);
        localStorage.setItem('blogPosts', JSON.stringify(storedPosts));
        loadPosts();
        resolve(newPost);
      } catch (error) {
        reject(error);
      }
    });
  };

  const updatePost = (id, postData) => {
    return new Promise((resolve, reject) => {
      try {
        if (!user) {
          reject(new Error('You must be logged in to update a post'));
          return;
        }
        const storedPosts = JSON.parse(localStorage.getItem('blogPosts') || '[]');
        const index = storedPosts.findIndex(post => post.id === id);
        
        if (index === -1) {
          reject(new Error('Post not found'));
          return;
        }

        // Check if user owns the post
        if (storedPosts[index].authorId !== user.id) {
          reject(new Error('You do not have permission to edit this post'));
          return;
        }

        storedPosts[index] = {
          ...storedPosts[index],
          ...postData,
          updatedAt: new Date().toISOString(),
        };
        
        localStorage.setItem('blogPosts', JSON.stringify(storedPosts));
        loadPosts();
        resolve(storedPosts[index]);
      } catch (error) {
        reject(error);
      }
    });
  };

  const deletePost = (id) => {
    return new Promise((resolve, reject) => {
      try {
        if (!user) {
          reject(new Error('You must be logged in to delete a post'));
          return;
        }
        const storedPosts = JSON.parse(localStorage.getItem('blogPosts') || '[]');
        const index = storedPosts.findIndex(post => post.id === id);
        
        if (index === -1) {
          reject(new Error('Post not found'));
          return;
        }

        // Check if user owns the post
        if (storedPosts[index].authorId !== user.id) {
          reject(new Error('You do not have permission to delete this post'));
          return;
        }

        storedPosts.splice(index, 1);
        localStorage.setItem('blogPosts', JSON.stringify(storedPosts));
        loadPosts();
        resolve();
      } catch (error) {
        reject(error);
      }
    });
  };

  return {
    posts,
    loading,
    getPost,
    createPost,
    updatePost,
    deletePost,
    loadPosts,
  };
};

