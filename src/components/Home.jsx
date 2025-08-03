import { useState, useEffect } from 'react';
import axios from 'axios';
import Post from './Post';

const Home = ({ user }) => {
  const [posts, setPosts] = useState([]);
  const [newPostContent, setNewPostContent] = useState('');
  const [error, setError] = useState('');
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/post`);
      setPosts(res.data);
    } catch (err) {
      console.error('Failed to fetch posts', err);
    }
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/post`,
        { content: newPostContent },
        { headers: { 'x-auth-token': token } }
      );
      setPosts([res.data, ...posts]);
      setNewPostContent('');
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.msg || 'An error occurred.');
    }
  };

  return (
    <div>
      <div className="bg-white p-4 rounded shadow-md mb-6">
        <h2 className="text-xl font-bold mb-4">Create a Post</h2>
        {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4">{error}</div>}
        <form onSubmit={handleCreatePost}>
          <textarea
            className="w-full p-2 border rounded resize-none"
            rows="3"
            placeholder="What's on your mind?"
            value={newPostContent}
            onChange={(e) => setNewPostContent(e.target.value)}
            required
          />
          <button
            type="submit"
            className="mt-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            Post
          </button>
        </form>
      </div>

      <h2 className="text-2xl font-bold mb-4">Post Feed</h2>
      <div className="space-y-4">
        {posts.length > 0 ? (
          posts.map((post) => <Post key={post._id} post={post} />)
        ) : (
          <p>No posts yet. Be the first to post!</p>
        )}
      </div>
    </div>
  );
};

export default Home;