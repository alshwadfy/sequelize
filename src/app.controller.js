import { checkDBConnection, syncDBConnection } from "./DB/connection.js";
import "./DB/models/index.js";
import userRouter from "./modules/users/user.controller.js";
import postRouter from "./modules/posts/post.controller.js";
import commentRouter from "./modules/comments/comment.controller.js";

export async function bootstrap(app, express) {
  app.use(express.json());

  await checkDBConnection();
  await syncDBConnection();

  app.use("/users", userRouter);
  app.use("/user", userRouter);
  app.use("/posts", postRouter);
  app.use("/comments", commentRouter);

  app.use((req, res) => {
    return res.status(404).json({ message: "Route not found" });
  });

  app.use((err, req, res, next) => {
    const status = err.status || 500;
    return res.status(status).json({
      message: err.message || "Internal server error",
    });
  });
}
