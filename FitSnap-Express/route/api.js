import express from "express";
import * as userController from "../controllers/userController.js";
import * as postController from "../controllers/postController.js";
import {
  createProgress,
  getProgressByPost,
  deleteProgress
} from "../controllers/progressController.js";

import * as commentController from "../controllers/commentController.js";
import { authenticateTokenMiddleware } from "../middlewares/authenticateTokenMiddleware.js";
import upload from "../middlewares/upload.js";

const api = express.Router();

// USER ROUTES
api.post("/signin", userController.signIn);
api.post("/signup", userController.signUp);

// POST ROUTES
api.post(
  "/post",
  upload.single("image"),
  authenticateTokenMiddleware,   // ✅ tambahkan ini
  postController.createPost
);

api.get("/post", authenticateTokenMiddleware, postController.listPost);
api.get("/post/:id", authenticateTokenMiddleware, postController.detailPost);

api.put(
  "/post/:id",
  authenticateTokenMiddleware,
  upload.single("image"),   // ✅ tambahkan ini juga
  postController.updatePost
);

api.delete("/post/:id", authenticateTokenMiddleware, postController.deletePost);

// PROGRESS ROUTES
api.post(
  "/progress/:postId",
  authenticateTokenMiddleware,
  upload.single("image"),
  createProgress
);


api.get("/progress/post/:postId", getProgressByPost);

api.delete("/progress/:id", authenticateTokenMiddleware, deleteProgress);
// COMMENT ROUTES
api.post("/comment", authenticateTokenMiddleware, commentController.createComment);
api.get("/comment", authenticateTokenMiddleware, commentController.listComment);
api.get("/comment/:id", authenticateTokenMiddleware, commentController.detailComment);
api.put("/comment/:id", authenticateTokenMiddleware, commentController.updateComment);
api.delete("/comment/:id", authenticateTokenMiddleware, commentController.deleteComment);

// Profile routes

api.get("/profile", authenticateTokenMiddleware, userController.getProfile);
api.put("/profile", authenticateTokenMiddleware,upload.single("image"), userController.updateProfile);
api.delete("/profile", authenticateTokenMiddleware, userController.deleteAccount);

export default api;