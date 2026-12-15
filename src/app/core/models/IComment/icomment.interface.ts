export interface IComment {
  _id: string;
  id: string;
  content: string;
  commentCreator: CommentCreator;
  post: string;
  parentComment: string | null;
  likes: unknown[];
  createdAt: string;
  likesCount: number;
  isReply: boolean;
  repliesCount?: number;
}

export interface CommentCreator {
  _id: string;
  id: string;
  name: string;
  username: string;
  photo: string;
  followersCount: number;
  followingCount: number;
  bookmarksCount: number;
}

