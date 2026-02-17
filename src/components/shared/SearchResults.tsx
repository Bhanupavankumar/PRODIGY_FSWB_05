import { FC, memo } from "react";
import { GridPostList, Loader } from "@/components/shared";
import { Models } from "appwrite";

interface SearchResultsProps {
  isSearchFetching: boolean;
  searchedPosts: { documents: Models.Document[] } | undefined;
  isLoading?: boolean;
}

const SearchResults: FC<SearchResultsProps> = memo(
  ({ isSearchFetching, searchedPosts, isLoading = false }) => {
    if (isSearchFetching || isLoading) {
      return <Loader />;
    }

    if (!searchedPosts || searchedPosts.documents.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-12">
          <img
            src="/assets/icons/search.svg"
            alt=""
            className="w-12 h-12 opacity-50 mb-4"
          />
          <p className="text-light-3 text-center max-w-sm">
            No posts found. Try searching with different keywords!
          </p>
        </div>
      );
    }

    return <GridPostList posts={searchedPosts.documents} />;
  }
);

SearchResults.displayName = "SearchResults";

export default SearchResults;
