import { useState, useCallback } from "react";

import { Input } from "@/components/ui";
import useDebounce from "@/hooks/useDebounce";
import useInfiniteScroll from "@/hooks/useInfiniteScroll";
import {
  GridPostList,
  Loader,
  SearchResults,
  PostSkeleton,
  ErrorFallback,
} from "@/components/shared";
import { useGetPosts, useSearchPosts } from "@/lib/react-query/queries";

const Explore = () => {
  const [searchValue, setSearchValue] = useState("");
  const debouncedSearch = useDebounce(searchValue, 500);

  const {
    data: posts,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading: isPostsLoading,
    isError: isPostsError,
  } = useGetPosts();

  const {
    data: searchedPosts,
    isFetching: isSearchFetching,
    isError: isSearchError,
  } = useSearchPosts(debouncedSearch);

  // Infinite scroll handler
  const handleLoadMore = useCallback(() => {
    if (!searchValue && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [searchValue, hasNextPage, isFetchingNextPage, fetchNextPage]);

  const loadMoreRef = useInfiniteScroll(handleLoadMore, {
    hasNextPage: !searchValue && (hasNextPage ?? true),
    isFetching: isFetchingNextPage,
  });

  // Initial loading state
  if (isPostsLoading && !posts) {
    return (
      <div className="explore-container">
        <div className="explore-inner_container">
          <h2 className="h3-bold md:h2-bold w-full">Search Posts</h2>
          <div className="flex gap-1 px-4 w-full rounded-lg bg-dark-4">
            <img
              src="/assets/icons/search.svg"
              width={24}
              height={24}
              alt=""
            />
            <Input
              type="text"
              placeholder="Search"
              className="explore-search"
              disabled
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-9 w-full max-w-5xl mt-16">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="w-full">
              <PostSkeleton />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Error state
  if (isPostsError || isSearchError) {
    return (
      <div className="explore-container">
        <div className="explore-inner_container">
          <h2 className="h3-bold md:h2-bold w-full">Search Posts</h2>
        </div>
        <ErrorFallback
          title="Failed to load posts"
          message="We couldn't load the posts. Please try again."
        />
      </div>
    );
  }

  const shouldShowSearchResults = searchValue.trim() !== "";
  const allPosts = posts?.pages?.flatMap((page) => page.documents) ?? [];
  const hasNoPosts = allPosts.length === 0 && !shouldShowSearchResults;

  return (
    <div className="explore-container">
      <div className="explore-inner_container">
        <h2 className="h3-bold md:h2-bold w-full">Search Posts</h2>
        <div className="flex gap-1 px-4 w-full rounded-lg bg-dark-4">
          <img
            src="/assets/icons/search.svg"
            width={24}
            height={24}
            alt=""
          />
          <Input
            type="text"
            placeholder="Search by caption, location, or tags..."
            className="explore-search"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            aria-label="Search posts"
          />
        </div>
      </div>

      {!shouldShowSearchResults && (
        <div className="flex-between w-full max-w-5xl mt-16 mb-7">
          <h3 className="body-bold md:h3-bold">Popular Today</h3>
          <div className="flex-center gap-3 bg-dark-3 rounded-xl px-4 py-2 cursor-pointer hover:bg-dark-2 transition-colors">
            <p className="small-medium md:base-medium text-light-2">All</p>
            <img
              src="/assets/icons/filter.svg"
              width={20}
              height={20}
              alt=""
            />
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-9 w-full max-w-5xl">
        {shouldShowSearchResults ? (
          <SearchResults
            isSearchFetching={isSearchFetching}
            searchedPosts={searchedPosts}
          />
        ) : hasNoPosts ? (
          <div className="w-full flex flex-col items-center justify-center py-12">
            <img
              src="/assets/icons/gallery-add.svg"
              alt=""
              className="w-12 h-12 opacity-50 mb-4"
            />
            <p className="text-light-3 text-center max-w-sm">
              No posts yet. Start creating to see posts here!
            </p>
          </div>
        ) : (
          allPosts.map((post) => (
            <GridPostList key={post.$id} posts={[post]} />
          ))
        )}
      </div>

      {hasNextPage && !shouldShowSearchResults && (
        <div ref={loadMoreRef} className="mt-10 w-full flex justify-center">
          {isFetchingNextPage && <Loader />}
        </div>
      )}
    </div>
  );
};

export default Explore;
