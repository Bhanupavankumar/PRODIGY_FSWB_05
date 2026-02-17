import { Link } from "react-router-dom";

const EmptyPostState = () => {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <img
        src="/assets/icons/gallery-add.svg"
        alt=""
        className="w-12 h-12 mb-4 opacity-50"
      />
      <h3 className="h3-bold text-light-1 mb-2">No posts yet</h3>
      <p className="text-light-3 mb-6 max-w-sm">
        Be the first to share a post with the community!
      </p>
      <Link
        to="/create-post"
        className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-3 rounded-lg font-medium transition-colors"
      >
        Create Post
      </Link>
    </div>
  );
};

export default EmptyPostState;
