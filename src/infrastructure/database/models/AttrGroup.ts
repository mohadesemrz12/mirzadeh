import mongoose from "mongoose";

export interface AttrGroupDocument extends mongoose.Document {
  name: string;
  label: string;
}

const attrGroupSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    label: { type: String, required: true, unique: true },
  },
  { timestamps: true }
);
export const AttrGroupModel = mongoose.model<AttrGroupDocument>(
  "AttrGroup",
  attrGroupSchema
);
