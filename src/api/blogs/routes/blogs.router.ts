import { randomUUID } from "crypto";
import { Router, type Request, type Response } from "express";
import { matchedData } from "express-validator";
import { db } from "../../../db/in-memory.db";
import { requireBasicAuth } from "../../../middleware/basic-auth.middleware";
import { sendValidationErrors } from "../../../middleware/validation.middleware";
import type { Blog } from "../types/blog";
import { blogCreateValidators, blogUpdateValidators } from "../blogs.validation";

export const blogsRouter = Router();

blogsRouter.get("/", (_req: Request, res: Response<Blog[]>) => {
  res.status(200).send(db.blogs);
});

blogsRouter.get("/:id", (req: Request<{ id: string }>, res: Response<Blog>) => {
  const blog = db.blogs.find((b) => b.id === req.params.id);
  if (!blog) {
    res.sendStatus(404);
    return;
  }
  res.status(200).send(blog);
});

blogsRouter.post(
  "/",
  requireBasicAuth,
  blogCreateValidators,
  sendValidationErrors,
  (req: Request, res: Response<Blog>) => {
    const { name, description, websiteUrl } = matchedData<{
      name: string;
      description: string;
      websiteUrl: string;
    }>(req, { locations: ["body"] });

    const blog: Blog = {
      id: randomUUID(),
      name,
      description,
      websiteUrl,
    };
    db.blogs.push(blog);
    res.status(201).send(blog);
  },
);

blogsRouter.put(
  "/:id",
  requireBasicAuth,
  blogUpdateValidators,
  sendValidationErrors,
  (req: Request<{ id: string }>, res: Response) => {
    const blog = db.blogs.find((b) => b.id === req.params.id);
    if (!blog) {
      res.sendStatus(404);
      return;
    }

    const { name, description, websiteUrl } = matchedData<{
      name: string;
      description: string;
      websiteUrl: string;
    }>(req, { locations: ["body"] });

    blog.name = name;
    blog.description = description;
    blog.websiteUrl = websiteUrl;

    res.sendStatus(204);
  },
);

blogsRouter.delete(
  "/:id",
  requireBasicAuth,
  (req: Request<{ id: string }>, res: Response) => {
    const idx = db.blogs.findIndex((b) => b.id === req.params.id);
    if (idx === -1) {
      res.sendStatus(404);
      return;
    }
    const id = db.blogs[idx]!.id;
    const hasPosts = db.posts.some((p) => p.blogId === id);
    if (hasPosts) {
      res.status(400).send({
        errorsMessages: [
          {
            message: "Delete all posts of the blog before deleting the blog",
            field: "id",
          },
        ],
      });
      return;
    }
    db.blogs.splice(idx, 1);
    res.sendStatus(204);
  },
);
