import { useEffect, useRef, useCallback } from "react";

interface UseInfiniteScrollOptions {
  hasNextPage?: boolean;
  isFetching?: boolean;
  threshold?: number;
}

const useInfiniteScroll = (
  onLoadMore: () => void,
  {
    hasNextPage = true,
    isFetching = false,
    threshold = 0.1,
  }: UseInfiniteScrollOptions = {}
) => {
  const ref = useRef<HTMLDivElement>(null);

  const handleObserver = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const target = entries[0];
      
      if (
        target.isIntersecting &&
        hasNextPage &&
        !isFetching
      ) {
        onLoadMore();
      }
    },
    [hasNextPage, isFetching, onLoadMore]
  );

  useEffect(() => {
    const observer = new IntersectionObserver(handleObserver, {
      threshold,
    });

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [handleObserver]);

  return ref;
};

export default useInfiniteScroll;
