import { Models } from "appwrite";
import { Link } from "react-router-dom";
import { memo } from "react";

import { PostStats } from "@/components/shared";
import { multiFormatDateString } from "@/lib/utils";
import { useUserContext } from "@/context/AuthContext";

type PostCardProps = {
  post: Models.Document;
};

const PostCard = memo(({ post }: PostCardProps) => {
  const { user } = useUserContext();

  if (!post?.creator) {
    return null;
  }

  const isOwnPost = user?.id === post.creator.$id;
  const hasImage = post.imageUrl && post.imageUrl.trim();
  const creatorImage = post.creator?.imageUrl || "/assets/icons/profile-placeholder.svg";
  const postImage = hasImage ? post.imageUrl : "/assets/icons/profile-placeholder.svg";

  return (
    <article className="post-card">
      {/* Header with creator info and edit button */}
      <div className="flex-between">
        <div className="flex items-center gap-3">
          <Link 
            to={`/profile/${post.creator.$id}`}
            className="hover:opacity-80 transition-opacity"
          >
            <img
              src={creatorImage}
              alt={post.creator?.name || "Creator"}
              className="w-12 h-12 rounded-full object-cover"
            />
          </Link>

          <div className="flex flex-col">
            <p className="base-medium lg:body-bold text-light-1">
              {post.creator?.name || "Unknown User"}
            </p>
            <div className="flex-center gap-2 text-light-3">
              <time className="subtle-semibold lg:small-regular">
                {multiFormatDateString(post.$createdAt)}
              </time>
              <span>•</span>
              {post.location && (
                <span className="subtle-semibold lg:small-regular">
                  {post.location}
                </span>
              )}
            </div>
          </div>
        </div>

        {isOwnPost && (
          <Link
            to={`/update-post/${post.$id}`}
            className="hover:opacity-75 transition-opacity"
            aria-label="Edit post"
          >
            <img
              src="/assets/icons/edit.svg"
              alt="Edit"
              width={20}
              height={20}
            />
          </Link>
        )}
      </div>

      {/* Caption and tags */}
      <Link to={`/posts/${post.$id}`} className="hover:opacity-90 transition-opacity">
        <div className="small-medium lg:base-medium py-5">
          <p className="text-light-1">{post.caption}</p>
          {post.tags && post.tags.length > 0 && (
            <ul className="flex gap-1 mt-2 flex-wrap">
              {post.tags.map((tag: string, index: number) => (
                <li key={`${tag}-${index}`} className="text-light-3 small-regular">
                  #{tag}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Post image */}
        <img
          src={postImage}
          alt={post.caption || "Post image"}
          className="post-card_img"
        />
      </Link>

      {/* Post stats (likes, comments, shares) */}
      <PostStats post={post} userId={user?.id || ""} />
    </article>
  );
});

PostCard.displayName = "PostCard";

export default PostCard;
