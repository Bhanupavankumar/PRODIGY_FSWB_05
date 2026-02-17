import { FC, HTMLAttributes } from "react";

interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  className?: string;
}

const Skeleton: FC<SkeletonProps> = ({ className = "", ...props }) => (
  <div
    className={`animate-pulse rounded-md bg-dark-3 ${className}`}
    {...props}
  />
);

export { Skeleton };
