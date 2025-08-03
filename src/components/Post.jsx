import { Link } from 'react-router-dom';

const Post = ({ post }) => {
  return (
    <div className="bg-gray-50 p-4 rounded shadow-sm border border-gray-200">
      <div className="flex justify-between items-center mb-2">
        <Link to={`/profile/${post.author._id}`} className="text-blue-600 font-semibold hover:underline">
          {post.author.name}
        </Link>
        <span className="text-gray-500 text-sm">
          {new Date(post.createdAt).toLocaleDateString()} at {new Date(post.createdAt).toLocaleTimeString()}
        </span>
      </div>
      <p className="text-gray-800">{post.content}</p>
    </div>
  );
};

export default Post;