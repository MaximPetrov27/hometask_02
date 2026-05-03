import express, { type Express } from "express";
import { blogsRouter } from "./api/blogs/routes/blogs.router";
import { postsRouter } from "./api/posts/routes/posts.router";
import { testingRouter } from "./api/testing/routes/testing.router";

export const setupApp = (app: Express): Express => {
  app.use(express.json()); // middleware для парсинга JSON в теле запроса

  // Swagger routes
  app.use("/ht_02/api/blogs", blogsRouter);
  app.use("/ht_02/api/posts", postsRouter);
  app.use("/ht_02/api/testing", testingRouter);

  // Auto-test routes
  app.use("/blogs", blogsRouter);
  app.use("/posts", postsRouter);
  app.use("/testing", testingRouter);

  app.get("/", (_req, res) => {
    res.status(200).send("hw02");
  });

  return app;
};
