import { User } from "../../DB/models/index.js";

export async function signup(req, res, next) {
  try {
    const { name, email, password, role } = req.body;

    if (email) {
      const existingUser = await User.findOne({ where: { email } });
      if (existingUser) {
        return res.status(400).json({ message: "Email already exists." });
      }
    }

    const user = User.build({ name, email, password, role });
    await user.save();

    return res.status(201).json({ message: "User added successfully." });
  } catch (error) {
    if (
      error.name === "SequelizeValidationError" ||
      error.name === "SequelizeUniqueConstraintError"
    ) {
      return res.status(400).json({
        message: "Validation error",
        errors: error.errors.map((e) => e.message),
      });
    }
    if (error.message === "Name must be greater than 2 characters") {
      return res.status(400).json({ message: error.message });
    }
    return next(error);
  }
}

export async function createOrUpdateUser(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid user id." });
    }

    const { name, email, password, role } = req.body;
    const payload = { id };

    if (name !== undefined) payload.name = name;
    if (email !== undefined) payload.email = email;
    if (password !== undefined) payload.password = password;
    if (role !== undefined) payload.role = role;

    await User.upsert(payload, { validate: false });

    return res
      .status(200)
      .json({ message: "User created or updated successfully" });
  } catch (error) {
    return next(error);
  }
}

export async function getUserByEmail(req, res, next) {
  try {
    const { email } = req.query;
    if (!email) {
      return res
        .status(400)
        .json({ message: "email query parameter is required" });
    }

    const user = await User.findOne({
      where: { email },
      attributes: { exclude: ["password"] },
    });

    if (!user) {
      return res.status(404).json({ message: "no user found" });
    }

    return res.status(200).json({ user });
  } catch (error) {
    return next(error);
  }
}

export async function getUserById(req, res, next) {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: { exclude: ["role", "password"] },
    });

    if (!user) {
      return res.status(404).json({ message: "no user found" });
    }

    return res.status(200).json(user);
  } catch (error) {
    return next(error);
  }
}
