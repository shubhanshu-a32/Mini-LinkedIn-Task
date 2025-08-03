import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Post from './Post';

const Profile = () => {
  const { userId } = useParams();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const profileRes = await axios.get(`${import.meta.env.VITE_API_URL}/auth/${userId}`, {
          headers: { 'x-auth-token': token }
        });
        setProfile(profileRes.data);

        const postsRes = await axios.get(`${import.meta.env.VITE_API_URL}/post/${userId}`);
        setPosts(postsRes.data);
      } catch (err) {
        setError('Failed to fetch profile or posts.');
      } finally {
        setLoading(false);
      }
    };
    fetchProfileData();
  }, [userId, token]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">{error}</p>;
  if (!profile) return <p>Profile not found.</p>;

  return (
    <div className="bg-white p-6 rounded shadow-md">
      <div className="mb-6">
        <h2 className="text-3xl font-bold">{profile.name}</h2>
        <p className="text-gray-600">{profile.email}</p>
        <p className="mt-4 text-gray-800">{profile.bio || 'No bio provided.'}</p>
      </div>
      <h3 className="text-2xl font-bold mb-4">Posts by {profile.name}</h3>
      <div className="space-y-4">
        {posts.length > 0 ? (
          posts.map((post) => <Post key={post._id} post={post} />)
        ) : (
          <p>This user has not made any posts yet.</p>
        )}
      </div>
    </div>
  );
};

export default Profile;