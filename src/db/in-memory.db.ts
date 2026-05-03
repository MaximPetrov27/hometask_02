import type { Blog } from "../api/blogs/types/blog";
import type { PostRecord } from "../api/posts/types/post";

export const db = {
  blogs: [] as Blog[],
  posts: [] as PostRecord[],
};

export function clearDatabase(): void {
  db.blogs.length = 0;
  db.posts.length = 0;
}
