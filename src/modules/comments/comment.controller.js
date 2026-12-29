import { Router } from "express";
import {
  createBulkComments,
  findOrCreateComment,
  searchComments,
  getNewestComments,
  getCommentDetails,
  updateComment,
} from "./comment.service.js";

const router = Router();

router.post("/", createBulkComments);
router.post("/find-or-create", findOrCreateComment);
router.get("/search", searchComments);
router.get("/newest/:postId", getNewestComments);
router.get("/details/:id", getCommentDetails);
router.patch("/:commentId", updateComment);

export default router;
