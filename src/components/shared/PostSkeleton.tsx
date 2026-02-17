import { FC, memo } from "react";

const PostSkeleton: FC = memo(() => {
  return (
    <div className="post-card">
      <div className="flex-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-dark-3 animate-pulse" />
          <div className="flex flex-col gap-2">
            <div className="h-4 w-24 bg-dark-3 animate-pulse rounded" />
            <div className="h-3 w-40 bg-dark-3 animate-pulse rounded" />
          </div>
        </div>
        <div className="w-5 h-5 bg-dark-3 animate-pulse rounded" />
      </div>

      <div className="mt-5 space-y-2">
        <div className="h-4 w-full bg-dark-3 animate-pulse rounded" />
        <div className="h-4 w-3/4 bg-dark-3 animate-pulse rounded" />
      </div>

      <div className="w-full h-80 bg-dark-3 animate-pulse rounded-lg mt-5" />

      <div className="flex-between mt-5">
        <div className="h-4 w-12 bg-dark-3 animate-pulse rounded" />
        <div className="h-4 w-12 bg-dark-3 animate-pulse rounded" />
      </div>
    </div>
  );
});

PostSkeleton.displayName = "PostSkeleton";

export default PostSkeleton;
