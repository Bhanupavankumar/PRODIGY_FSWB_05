import { Link } from "react-router-dom";

interface ErrorFallbackProps {
  title?: string;
  message?: string;
  action?: {
    label: string;
    href: string;
  };
}

const ErrorFallback = ({
  title = "Something went wrong",
  message = "We encountered an error while loading this content. Please try again.",
  action = { label: "Go to Home", href: "/" },
}: ErrorFallbackProps) => {
  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <img
        src="/assets/icons/logout.svg"
        alt=""
        className="w-12 h-12 mb-4 opacity-50 rotate-180"
      />
      <h3 className="h3-bold text-light-1 mb-2">{title}</h3>
      <p className="text-light-3 mb-6 max-w-sm">{message}</p>
      <div className="flex gap-3">
        <button
          onClick={handleRefresh}
          className="bg-dark-4 hover:bg-dark-3 text-light-1 px-6 py-2 rounded-lg font-medium transition-colors"
        >
          Retry
        </button>
        <Link
          to={action.href}
          className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
        >
          {action.label}
        </Link>
      </div>
    </div>
  );
};

export default ErrorFallback;
