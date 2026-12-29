import { Op } from "sequelize";
import { Comment, User, Post } from "../../DB/models/index.js";

export async function createBulkComments(req, res, next) {
  try {
    const comments = Array.isArray(req.body) ? req.body : req.body?.comments;
    if (!Array.isArray(comments) || comments.length === 0) {
      return res
        .status(400)
        .json({ message: "comments must be a non-empty array." });
    }

    await Comment.bulkCreate(comments);

    return res.status(201).json({ message: "comments created." });
  } catch (error) {
    if (error.name === "SequelizeValidationError") {
      return res.status(400).json({
        message: "Validation error",
        errors: error.errors.map((e) => e.message),
      });
    }
    return next(error);
  }
}

export async function findOrCreateComment(req, res, next) {
  try {
    const { postId, userId, content } = req.body;
    const [comment, created] = await Comment.findOrCreate({
      where: { postId, userId, content },
      defaults: { postId, userId, content },
    });

    return res.status(created ? 201 : 200).json({ comment, created });
  } catch (error) {
    if (error.name === "SequelizeValidationError") {
      return res.status(400).json({
        message: "Validation error",
        errors: error.errors.map((e) => e.message),
      });
    }
    return next(error);
  }
}

export async function searchComments(req, res, next) {
  try {
    const { word } = req.query;
    if (!word) {
      return res
        .status(400)
        .json({ message: "word query parameter is required" });
    }

    const { count, rows } = await Comment.findAndCountAll({
      where: {
        content: {
          [Op.like]: `%${word}%`,
        },
      },
    });

    if (count === 0) {
      return res.status(404).json({ message: "no comments found." });
    }

    return res.status(200).json({ count, comments: rows });
  } catch (error) {
    return next(error);
  }
}

export async function getNewestComments(req, res, next) {
  try {
    const comments = await Comment.findAll({
      where: { postId: req.params.postId },
      attributes: ["id", "content", "createdAt"],
      order: [
        ["createdAt", "DESC"],
        ["id", "DESC"],
      ],
      limit: 3,
    });

    return res.status(200).json(comments);
  } catch (error) {
    return next(error);
  }
}

export async function getCommentDetails(req, res, next) {
  try {
    const comment = await Comment.findByPk(req.params.id, {
      attributes: ["id", "content"],
      include: [
        {
          model: User,
          as: "user",
          attributes: ["id", "name", "email"],
        },
        {
          model: Post,
          as: "post",
          attributes: ["id", "title", "content"],
        },
      ],
    });

    if (!comment) {
      return res.status(404).json({ message: "no comment found" });
    }

    return res.status(200).json(comment);
  } catch (error) {
    return next(error);
  }
}

export async function updateComment(req, res, next) {
  try {
    const { userId, content } = req.body;
    const comment = await Comment.findByPk(req.params.commentId);

    if (!comment) {
      return res.status(404).json({ message: "comment not found." });
    }

    if (Number(comment.userId) !== Number(userId)) {
      return res
        .status(403)
        .json({ message: "You are not authorized to update this comment." });
    }

    comment.content = content;
    await comment.save();

    return res.status(200).json({ message: "Comment updated." });
  } catch (error) {
    if (error.name === "SequelizeValidationError") {
      return res.status(400).json({
        message: "Validation error",
        errors: error.errors.map((e) => e.message),
      });
    }
    return next(error);
  }
}
