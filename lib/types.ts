export type Profile = {
  id: string;
  username: string;
  display_name: string;
  bio: string | null;
  is_team: boolean;
  created_at: string;
};

export type Post = {
  id: string;
  author_id: string;
  content: string;
  created_at: string;
  profiles?: Profile | null;
  likes_count?: number;
  comments_count?: number;
  liked_by_me?: boolean;
};

export type Comment = {
  id: string;
  post_id: string;
  author_id: string;
  content: string;
  created_at: string;
  profiles?: Profile | null;
};
