"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function VendorsPage() {
  const [showForm, setShowForm] = useState(false);

  const [vendors, setVendors] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    vendorId: "",
    vendorName: "",
    category: "",
    contactPerson: "",
    mobileNumber: "",
    alternateNumber: "",
    location: "",
    servicesOffered: "",
    priceRange: "",
    paymentTerms: "",
    availability: "",
    notes: "",
  });

  useEffect(() => {
    fetchVendors();
  }, []);

  const fetchVendors = async () => {
    const res = await fetch("/api/vendors");
    const data = await res.json();

    setVendors(data);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

const saveVendor = async () => {
  let res;

  if (editingId) {
    res = await fetch("/api/vendors", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        _id: editingId,
        ...formData,
      }),
    });
  } else {
    res = await fetch("/api/vendors", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });
  }

  if (res.ok) {
    setEditingId(null);

    setShowForm(false);

    setFormData({
      vendorId: "",
      vendorName: "",
      category: "",
      contactPerson: "",
      mobileNumber: "",
      alternateNumber: "",
      location: "",
      servicesOffered: "",
      priceRange: "",
      paymentTerms: "",
      availability: "",
      notes: "",
    });

    fetchVendors();

    alert(
      editingId
        ? "Vendor Updated Successfully"
        : "Vendor Saved Successfully"
    );
  }
};
const deleteVendor = async (id: string) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this vendor?"
  );

  if (!confirmDelete) return;

  await fetch(`/api/vendors?id=${id}`, {
    method: "DELETE",
  });

  fetchVendors();
};

const editVendor = (vendor: any) => {
  setEditingId(vendor._id);

  setFormData({
    vendorId: vendor.vendorId || "",
    vendorName: vendor.vendorName || "",
    category: vendor.category || "",
    contactPerson: vendor.contactPerson || "",
    mobileNumber: vendor.mobileNumber || "",
    alternateNumber: vendor.alternateNumber || "",
    location: vendor.location || "",
    servicesOffered: vendor.servicesOffered || "",
    priceRange: vendor.priceRange || "",
    paymentTerms: vendor.paymentTerms || "",
    availability: vendor.availability || "",
    notes: vendor.notes || "",
  });

  setShowForm(true);
};

  return (
    <div className="p-8">

        <div className="mb-6 flex items-center justify-between">

        <div className="flex items-center gap-3">

            <Link href="/admin">
            <button className="rounded bg-gray-600 px-4 py-2 text-white hover:bg-gray-700">
                ← Back
            </button>
            </Link>

            <h1 className="text-3xl font-bold">
            Vendor Management
            </h1>

        </div>

        <button
            onClick={() => setShowForm(!showForm)}
            className="rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700"
        >
            Add Vendor
        </button>

        </div>

      {showForm && (
        <div className="mb-8 rounded border p-6">

          <div className="grid grid-cols-2 gap-4">

            <input
              name="vendorId"
              placeholder="Vendor ID"
              value={formData.vendorId}
              onChange={handleChange}
              className="border p-2"
            />

            <input
              name="vendorName"
              placeholder="Vendor Name"
              value={formData.vendorName}
              onChange={handleChange}
              className="border p-2"
            />

            <input
              name="category"
              placeholder="Category"
              value={formData.category}
              onChange={handleChange}
              className="border p-2"
            />

            <input
              name="contactPerson"
              placeholder="Contact Person"
              value={formData.contactPerson}
              onChange={handleChange}
              className="border p-2"
            />

            <input
              name="mobileNumber"
              placeholder="Mobile Number"
              value={formData.mobileNumber}
              onChange={handleChange}
              className="border p-2"
            />

            <input
              name="alternateNumber"
              placeholder="Alternate Number"
              value={formData.alternateNumber}
              onChange={handleChange}
              className="border p-2"
            />

            <input
              name="location"
              placeholder="Location"
              value={formData.location}
              onChange={handleChange}
              className="border p-2"
            />

            <input
              name="servicesOffered"
              placeholder="Services Offered"
              value={formData.servicesOffered}
              onChange={handleChange}
              className="border p-2"
            />

            <input
              name="priceRange"
              placeholder="Price Range"
              value={formData.priceRange}
              onChange={handleChange}
              className="border p-2"
            />

            <input
              name="paymentTerms"
              placeholder="Payment Terms"
              value={formData.paymentTerms}
              onChange={handleChange}
              className="border p-2"
            />

            <input
              name="availability"
              placeholder="Availability"
              value={formData.availability}
              onChange={handleChange}
              className="border p-2"
            />

            <input
              name="notes"
              placeholder="Notes"
              value={formData.notes}
              onChange={handleChange}
              className="border p-2"
            />

          </div>

          <button
            onClick={saveVendor}
            className="mt-4 rounded bg-blue-600 px-4 py-2 text-white"
          >
            Save Vendor
          </button>

        </div>
      )}

      <table className="w-full border">

        <thead>
          <tr className="bg-gray-200">

            <th className="border p-2">Vendor ID</th>
            <th className="border p-2">Vendor Name</th>
            <th className="border p-2">Category</th>
            <th className="border p-2">Contact</th>
            <th className="border p-2">Mobile</th>
            <th className="border p-2">Location</th>
            <th className="border p-2">Actions</th>

          </tr>
        </thead>

        <tbody>

          {vendors.map((vendor) => (
            <tr key={vendor._id}>

              <td className="border p-2">
                {vendor.vendorId}
              </td>

              <td className="border p-2">
                {vendor.vendorName}
              </td>

              <td className="border p-2">
                {vendor.category}
              </td>

              <td className="border p-2">
                {vendor.contactPerson}
              </td>

              <td className="border p-2">
                {vendor.mobileNumber}
              </td>

              <td className="border p-2">
                {vendor.location}
              </td>
              
              <td className="border p-2">

                <div className="flex gap-2">

                    <button
                    onClick={() => editVendor(vendor)}
                    className="rounded bg-yellow-500 px-3 py-1 text-white"
                    >
                    Edit
                    </button>

                    <button
                    onClick={() => deleteVendor(vendor._id)}
                    className="rounded bg-red-600 px-3 py-1 text-white"
                    >
                    Delete
                    </button>

                </div>

            </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}