import type { Request, Response } from "express";
import {
  AuthResponse,
  IUpdateUser,
  IUser,
  LoginDTO,
  RegisterDTO,
  ChangePasswordDTO,
} from "../../../shared/types/user.types";
import {
  loginSchema,
  signupSchema,
  type SignupFormData,
} from "../../../shared/validators/auth.validators";
import User from "../models/user.model";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import cloudinary from "../utils/cloudinary";
import fs from "fs";

// const avatarDicebear = `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(name)}`;

export const register = async (req: Request, res: Response) => {
  try {
    const result = signupSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        message: "Registration failed",
        errors: result.error.issues,
      });
    }
    const { email, name, password }: RegisterDTO = result.data;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "Registration failed. Please check your data" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPass = await bcrypt.hash(password, salt);

    const avatarDicebear = `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(name)}`;
    // const avatarDivebear2 = `https://api.dicebear.com/9.x/adventurer/svg?seed=${encodeURIComponent(name)}`;
    // const avatarDicebear3 = `https://api.dicebear.com/9.x/avataaars/svg?seed=${encodeURIComponent(name)}`;

    const user = await User.create({
      email,
      name,
      password: hashedPass,
      avatar: avatarDicebear,
    });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET!, {
      expiresIn: "7d",
    });

    const response: AuthResponse = {
      token,
      user: {
        _id: user._id.toString(),
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        bio: user.bio,
        createdAt: user.createdAt,
        // location: user.location,
      },
    };
    res.status(201).json(response);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
export const login = async (req: Request, res: Response) => {
  try {
    const result = loginSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({
        message: "Invalid credentials",
        errors: result.error.issues,
      });
    }
    const { email, password }: LoginDTO = result.data;

    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const comparePass = await bcrypt.compare(password, user.password);
    if (!comparePass) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id },

      process.env.JWT_SECRET!,

      { expiresIn: "7d" },
    );

    const response: AuthResponse = {
      token,
      user: {
        _id: user._id.toString(),
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        bio: user.bio,
        createdAt: user.createdAt,
        // location: user.location,
      },
    };

    res.status(200).json(response);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getMe = async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.userId).select("-password"); ///

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const meUpdate = async (req: Request, res: Response) => {
  try {
    if (!req.userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!req.body) {
      return res.status(400).json({ message: "Bad Request" });
    }

    const { name, bio, email } = req.body;
    const user = await User.findByIdAndUpdate(
      req.userId,
      { $set: { name, bio, email } },

      { new: true, runValidators: true },
    ).select("-password");

    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }

    res.status(200).json(user);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};

export const changePassword = async (req: Request, res: Response) => {
  try {
    if (!req.userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const { currentPassword, newPassword }: ChangePasswordDTO = req.body;

    console.log(currentPassword);
    console.log(newPassword);

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: "All fields are required!" });
    }

    const user = await User.findById(req.userId).select("+password");
    console.log(user?.password);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isPasswordValid = await bcrypt.compare(
      currentPassword,
      user.password,
    );

    if (!isPasswordValid) {
      return res.status(400).json({ message: "Current password is incorrect" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);
    user.password = hashedPassword;

    await user.save();

    return res.status(200).json({ message: "Password changed successfully" });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "Server error",
    });
  }
};

export const uploadAvatar = async (req: Request, res: Response) => {
  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" });
  }

  if (!req.userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  try {
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: "uploads",
      transformation: [
        { width: 400, height: 400, crop: "fill", gravity: "face" },
        { quality: "auto:good" },
        { fetch_format: "auto" },
      ],
    });

    if (fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    const user = await User.findByIdAndUpdate(
      req.userId,
      {
        avatar: result.secure_url,
      },
      { new: true },
    ).select("-password");

    if (!user) {
      return res.status(404).json({ message: "Not found user" });
    }

    res.status(200).json({
      message: "Avatar updated successfully",
      avatar: result.secure_url,
      user,
    });
  } catch (error: any) {
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    console.log("Cloudinar error:", error);
    res.status(500).json({ message: "Upload failed", error: error.message });
  }
};

export const deleteAvatar = async (req: Request, res: Response) => {
  if (!req.userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const user = await User.findByIdAndUpdate(
      req.userId,
      {
        avatar: "https://via.placeholder.com/150",
      },
      { new: true },
    ).select("-password");

    if (!user) {
      return res.status(404).json({ user: "User not found" });
    }

    res.status(200).json({ message: "Avatar deleted", user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
