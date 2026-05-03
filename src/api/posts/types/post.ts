export type PostRecord = {
  id: string;
  title: string;
  shortDescription: string;
  content: string;
  blogId: string;
};

export type PostView = PostRecord & {
  blogName: string;
};
