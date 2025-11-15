import mongoose, { Schema, Document } from "mongoose";

export interface IErrorLog extends Document {
  _id: string;
  message: string;
  stack?: string;
  statusCode: number;
  path: string;
  method: string;
  userId?: string;
  createdAt: Date;
}

const errorLogSchema: Schema<IErrorLog> = new Schema(
  {
    message: {
      type: String,
      required: true,
    },
    stack: String,
    statusCode: {
      type: Number,
      default: 500,
    },
    path: {
      type: String,
      required: true,
    },
    method: {
      type: String,
      required: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

const ErrorLog = mongoose.model<IErrorLog>("ErrorLog", errorLogSchema);
export default ErrorLog;
