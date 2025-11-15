import jwt from "jsonwebtoken";

export const generateToken = (userId: string): string => {
  return jwt.sign({ userId }, process.env.JWT_SECRET || "secret", {
    expiresIn: process.env.JWT_EXPIRE || "7d",
  });
};

export const hashString = async (str: string): Promise<string> => {
  const crypto = require("crypto");
  return crypto.createHash("sha256").update(str).digest("hex");
};

export const verifyToken = (token: string): { userId: string } | null => {
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret") as {
      userId: string;
    };
    return decoded;
  } catch (error) {
    return null;
  }
};
