import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, index: true }, // Added index here
    description: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: String, required: true },
    image1: { type: String },
    image2: { type: String },
    image3: { type: String },
    category: {
      type: String,
      required: true,
      enum: [
        "BathroomTools",
        "Cabinet",
        "Lighting",
        "Appliances",
        "FlooringTiles",
        "Fixtures",
        "HomeDecor",
      ],
    },
    additionalInfo: [
      {
        key: String, // E.g., "Material", "Dimensions", "Warranty"
        value: String, // E.g., "100% Cotton", "10 x 10 inches", "2 years"
      },
    ],
    discount: { type: Number },
    mark: { type: String, required: true },

    stock: { type: Number, required: true },
  },
  { timestamps: true }
);

export default mongoose.models.Product ||
  mongoose.model("Product", productSchema);
