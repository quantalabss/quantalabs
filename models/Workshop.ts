import { Schema, model, models } from "mongoose";

const WorkshopSchema = new Schema(
  {
    name: { type: String, required: true },
    affiliation: { type: String, required: false },
    email: { type: String, required: true },
    topic: { type: String, required: true },
    message: { type: String, required: true },
  },
  { timestamps: true, collection: "workshops" }
);

const Workshop = models.Workshop || model("Workshop", WorkshopSchema);

export default Workshop;
