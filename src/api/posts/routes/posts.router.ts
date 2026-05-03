import { randomUUID } from "crypto";
import { Router, type Request, type Response } from "express";
import { matchedData } from "express-validator";
import { db } from "../../../db/in-memory.db";
import { requireBasicAuth } from "../../../middleware/basic-auth.middleware";
import { sendValidationErrors } from "../../../middleware/validation.middleware";
import { postCreateValidators, postUpdateValidators } from "../posts.validation";
import type { PostRecord, PostView } from "../types/post";
import { toPostView } from "../utils/to-post-view";

export const postsRouter = Router();

postsRouter.get("/", (_req: Request, res: Response<PostView[]>) => {
  res.status(200).send(db.posts.map(toPostView));
});

postsRouter.get("/:id", (req: Request<{ id: string }>, res: Response<PostView>) => {
  const post = db.posts.find((p) => p.id === req.params.id);
  if (!post) {
    res.sendStatus(404);
    return;
  }
  res.status(200).send(toPostView(post));
});

postsRouter.post(
  "/",
  requireBasicAuth,
  postCreateValidators,
  sendValidationErrors,
  (req: Request, res: Response<PostView>) => {
    const { title, shortDescription, content, blogId } = matchedData<{
      title: string;
      shortDescription: string;
      content: string;
      blogId: string;
    }>(req, { locations: ["body"] });

    const record: PostRecord = {
      id: randomUUID(),
      title,
      shortDescription,
      content,
      blogId,
    };
    db.posts.push(record);
    res.status(201).send(toPostView(record));
  },
);

postsRouter.put(
  "/:id",
  requireBasicAuth,
  postUpdateValidators,
  sendValidationErrors,
  (req: Request<{ id: string }>, res: Response) => {
    const post = db.posts.find((p) => p.id === req.params.id);
    if (!post) {
      res.sendStatus(404);
      return;
    }

    const { title, shortDescription, content, blogId } = matchedData<{
      title: string;
      shortDescription: string;
      content: string;
      blogId: string;
    }>(req, { locations: ["body"] });

    post.title = title;
    post.shortDescription = shortDescription;
    post.content = content;
    post.blogId = blogId;

    res.sendStatus(204);
  },
);

postsRouter.delete(
  "/:id",
  requireBasicAuth,
  (req: Request<{ id: string }>, res: Response) => {
    const idx = db.posts.findIndex((p) => p.id === req.params.id);
    if (idx === -1) {
      res.sendStatus(404);
      return;
    }
    db.posts.splice(idx, 1);
    res.sendStatus(204);
  },
);
