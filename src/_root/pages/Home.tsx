import { useMemo } from "react";
import { Models } from "appwrite";

// import { useToast } from "@/components/ui/use-toast";
import {
  Loader,
  PostCard,
  WelcomeBanner,
  TopCreators,
  EmptyPostState,
  ErrorFallback,
} from "@/components/shared";
import { useGetRecentPosts, useGetUsers } from "@/lib/react-query/queries";
import { useUserContext } from "@/context/AuthContext";
import {
  DEMO_POSTS,
  SAMPLE_CREATORS,
  HOME_PAGE_CONFIG,
} from "@/constants/index";

const Home = () => {
  // const { toast } = useToast();
  const { user } = useUserContext();

  const {
    data: posts,
    isLoading: isPostLoading,
    isError: isErrorPosts,
  } = useGetRecentPosts();
  const {
    data: creators,
    isLoading: isUserLoading,
    isError: isErrorCreators,
  } = useGetUsers(HOME_PAGE_CONFIG.MORE_CREATORS_LIMIT);

  // Memoized post combination for performance optimization
  const allPosts = useMemo<Models.Document[]>(() => {
    if (posts?.documents?.length) {
      return [
        ...(DEMO_POSTS as unknown as Models.Document[]),
        ...posts.documents,
      ];
    }
    return DEMO_POSTS as unknown as Models.Document[];
  }, [posts?.documents]);

  // Memoized total post count
  const totalPostCount = useMemo(() => allPosts.length, [allPosts]);

  // Error states with specific messages
  if (isErrorPosts || isErrorCreators) {
    return (
      <div className="flex flex-1">
        <div className="home-container">
          <ErrorFallback
            title="Unable to load feed"
            message={
              isErrorPosts
                ? "We couldn't fetch the latest posts. Please try again."
                : "We couldn't load creators. Please try again."
            }
          />
        </div>
        <div className="home-creators">
          <ErrorFallback
            title="Unable to load creators"
            message="Please try refreshing the page."
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1">
      <div className="home-container">
        {/* Welcome Banner Component */}
        <WelcomeBanner userName={user.name} />

        <div className="home-posts">
          <div className="flex items-center justify-between w-full mb-6">
            <h2 className="h3-bold md:h2-bold text-left">Home Feed</h2>
            <span className="text-light-3 subtle-medium" aria-live="polite">
              {totalPostCount} {totalPostCount === 1 ? "post" : "posts"}
            </span>
          </div>

          {isPostLoading && !posts ? (
            <Loader />
          ) : allPosts.length > 0 ? (
            <ul
              className="flex flex-col flex-1 gap-9 w-full"
              role="list"
              aria-label="Feed posts"
            >
              {allPosts.map((post: any) => (
                <li
                  key={post.$id}
                  className="flex justify-center w-full"
                  role="listitem"
                >
                  <PostCard post={post} />
                </li>
              ))}
            </ul>
          ) : (
            <EmptyPostState />
          )}
        </div>
      </div>

      {/* Top Creators Component */}
      <TopCreators
        creators={creators as any}
        isLoading={isUserLoading}
        isError={isErrorCreators}
        sampleCreators={SAMPLE_CREATORS.slice(
          0,
          HOME_PAGE_CONFIG.FEATURED_CREATORS_LIMIT
        )}
      />
    </div>
  );
};

export default Home;
