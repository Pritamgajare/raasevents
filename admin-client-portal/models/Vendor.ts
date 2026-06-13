import mongoose from "mongoose";

const VendorSchema = new mongoose.Schema(
  {
    vendorId: String,
    vendorName: String,
    category: String,
    contactPerson: String,
    mobileNumber: String,
    alternateNumber: String,
    location: String,
    servicesOffered: String,
    priceRange: String,
    paymentTerms: String,
    availability: String,
    notes: String,
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Vendor ||
  mongoose.model("Vendor", VendorSchema);