import mongoose, { Document, Schema } from "mongoose";

export interface IUser extends Document {
    userName: string,
    email: string,
    password: string
}

const UserSchema = new Schema<IUser>({
    userName: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true }
})

export const user = mongoose.model<IUser>("users", UserSchema);


