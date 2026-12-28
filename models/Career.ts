import { Schema, model, models } from "mongoose";

const CareerSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    role: { type: String, required: true },
    profileUrl: { type: String, required: false },
    note: { type: String, required: true },
  },
  { timestamps: true, collection: "careers" }
);

const Career = models.Career || model("Career", CareerSchema);

export default Career;
