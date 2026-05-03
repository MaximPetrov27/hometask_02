import { db } from "../../../db/in-memory.db";
import type { PostRecord } from "../types/post";
import type { PostView } from "../types/post";

export function toPostView(record: PostRecord): PostView {
  const blog = db.blogs.find((b) => b.id === record.blogId);
  return {
    ...record,
    blogName: blog?.name ?? "",
  };
}
