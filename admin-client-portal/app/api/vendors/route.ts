import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Vendor from "@/models/Vendor";

export async function GET() {
  await connectDB();

  const vendors = await Vendor.find().sort({
    createdAt: -1,
  });

  return NextResponse.json(vendors);
}

export async function POST(req: Request) {
  await connectDB();

  const body = await req.json();

  const vendor = await Vendor.create(body);

  return NextResponse.json(vendor);
}

export async function PUT(req: Request) {
  await connectDB();

  const body = await req.json();

  const { _id, ...data } = body;

  const updatedVendor = await Vendor.findByIdAndUpdate(
    _id,
    data,
    { new: true }
  );

  return NextResponse.json(updatedVendor);
}

export async function DELETE(req: Request) {
  await connectDB();

  const { searchParams } = new URL(req.url);

  const id = searchParams.get("id");

  await Vendor.findByIdAndDelete(id);

  return NextResponse.json({
    message: "Deleted Successfully",
  });
}