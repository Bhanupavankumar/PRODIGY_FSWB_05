import { Link } from "react-router-dom";

interface WelcomeBannerProps {
  userName?: string;
}

const WelcomeBanner = ({ userName }: WelcomeBannerProps) => {
  return (
    <div className="w-full mb-6">
      <div className="bg-dark-4 rounded-xl p-6 border border-dark-4">
        <h1 className="h3-bold md:h2-bold text-light-1 mb-2">
          Welcome back{userName ? `, ${userName}` : ""}! 👋
        </h1>
        <p className="text-light-3 mb-4">
          Here's what's happening in your feed today.
        </p>
        <Link
          to="/create-post"
          className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-3 rounded-lg font-medium transition-colors inline-flex items-center gap-2"
          aria-label="Create a new post"
        >
          <img 
            src="/assets/icons/add-post.svg" 
            alt="" 
            className="w-5 h-5 invert"
          />
          Create New Post
        </Link>
      </div>
    </div>
  );
};

export default WelcomeBanner;
