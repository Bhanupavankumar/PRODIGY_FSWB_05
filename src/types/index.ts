import { Models } from "appwrite";

// Navigation
export type INavLink = {
  imgURL: string;
  route: string;
  label: string;
};

// User Types
export type IUser = {
  id: string;
  name: string;
  username: string;
  email: string;
  imageUrl: string;
  bio: string;
  followers?: number;
  following?: number;
};

export type INewUser = {
  name: string;
  email: string;
  username: string;
  password: string;
};

export type IUpdateUser = {
  userId: string;
  name: string;
  bio: string;
  imageId: string;
  imageUrl: URL | string;
  file: File[];
};

// Post Types
export type IPost = Models.Document & {
  caption: string;
  imageUrl: string;
  imageId: string;
  location?: string;
  tags?: string[];
  likes?: string[];
  creator?: IUser;
  $createdAt: string;
  $id: string;
};

export type INewPost = {
  userId: string;
  caption: string;
  file: File[];
  location?: string;
  tags?: string;
};

export type IUpdatePost = {
  postId: string;
  caption: string;
  imageId: string;
  imageUrl: URL;
  file: File[];
  location?: string;
  tags?: string;
};

// Form Types
export type IPostFormValues = {
  caption: string;
  file: File[];
  location: string;
  tags: string;
};

export type IProfileFormValues = {
  file: File[];
  name: string;
  username: string;
  email: string;
  bio: string;
};

// Response Types
export type IAuthResponse = {
  user: IUser;
  session: {
    $id: string;
    userId: string;
  };
};

export type IApiResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
};

export type IPageInfo = {
  pageSize: number;
  pageNumber: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};

// Search & Filter
export type ISearchParams = {
  query: string;
  limit?: number;
  offset?: number;
};

export type ISearchResult = {
  documents: IPost[];
  total: number;
};

// File Upload
export type IUploadResponse = {
  $id: string;
  bucketId: string;
  name: string;
  signature: string;
  mimeType: string;
  sizeOriginal: number;
  chunksTotal: number;
  chunksUploaded: number;
};

