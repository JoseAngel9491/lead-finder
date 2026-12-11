// components/LeadCard.tsx
"use client";

type Lead = {
  name: string;
  address: string;
  phone: string;
  rating: number;
  reviews: number;
  website: string | null;
};

type Props = {
  lead: Lead;
  onGenerateEmail: (lead: Lead) => void;
};

export default function LeadCard({ lead, onGenerateEmail }: Props) {
  return (
    <div className="bg-white p-5 rounded-xl shadow border">
      <div className="flex justify-between items-start">
        <h3 className="font-bold text-lg">{lead.name}</h3>
        <span className="bg-red-100 text-red-700 text-xs px-2 py-1 rounded-full font-bold">
          {lead.website ? "Has Website" : "NO WEBSITE 🔥"}
        </span>
      </div>

      <p className="text-gray-600 text-sm mt-1">{lead.address}</p>
      <p className="text-sm mt-2">
        ⭐ {lead.rating} - {lead.reviews} reviews
      </p>
      <p className="text-sm">📞 {lead.phone || "No phone"}</p>

      <button
        onClick={() => onGenerateEmail(lead)}
        className="mt-4 w-full bg-blue-600 text-white p-2 rounded-lg font-bold hover:bg-blue-700"
      >
        Generate Email with AI ✉️
      </button>
    </div>
  );
}