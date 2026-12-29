import { Sequelize } from "sequelize";
import { Post, User, Comment } from "../../DB/models/index.js";

export async function createPost(req, res, next) {
  try {
    const { title, content, userId } = req.body;
    const post = new Post({ title, content, userId });
    await post.save();

    return res.status(201).json({ message: "Post created successfully." });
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

export async function getPostsDetails(req, res, next) {
  try {
    const posts = await Post.findAll({
      attributes: ["id", "title"],
      include: [
        {
          model: User,
          as: "user",
          attributes: ["id", "name"],
        },
        {
          model: Comment,
          as: "comments",
          attributes: ["id", "content"],
        },
      ],
    });

    return res.status(200).json(posts);
  } catch (error) {
    return next(error);
  }
}

export async function getPostsCommentCount(req, res, next) {
  try {
    const posts = await Post.findAll({
      attributes: [
        "id",
        "title",
        [Sequelize.fn("COUNT", Sequelize.col("comments.id")), "commentCount"],
      ],
      include: [
        {
          model: Comment,
          as: "comments",
          attributes: [],
        },
      ],
      group: ["Post.id", "Post.title"],
    });

    const result = posts.map((post) => ({
      id: post.id,
      title: post.title,
      commentCount: Number(post.get("commentCount")),
    }));

    return res.status(200).json(result);
  } catch (error) {
    return next(error);
  }
}

export async function deletePost(req, res, next) {
  try {
    const post = await Post.findByPk(req.params.postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found." });
    }

    const userId = req.body?.userId;
    if (Number(post.userId) !== Number(userId)) {
      return res
        .status(403)
        .json({ message: "You are not authorized to delete this post." });
    }

    await post.destroy();

    return res.status(200).json({ message: "Post deleted." });
  } catch (error) {
    return next(error);
  }
}
