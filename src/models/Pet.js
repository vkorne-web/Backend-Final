import mongoose from "mongoose";

const petSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    specie: { type: String, required: true },
    birthDate: { type: Date },
    adopted: { type: Boolean, default: false },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    image: { type: String },
  },
  { timestamps: true }
);

const Pet = mongoose.model("Pets", petSchema);

export default Pet;
