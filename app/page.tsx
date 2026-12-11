// app/page.tsx
"use client";

import { useState } from "react";
import SearchForm from "../components/SearchForm";
import LeadCard from "../components/LeadCard";
import EmailPreview from "../components/EmailPreview";

type Lead = {
  name: string;
  address: string;
  phone: string;
  rating: number;
  reviews: number;
  website: string | null;
};

export default function Home() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedEmail, setSelectedEmail] = useState("");
  const [selectedBusiness, setSelectedBusiness] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSearch(query: string, location: string) {
    setLoading(true);
    // For now, demo data so you can test without API keys
    // Later we connect to /api/search
    const demoLeads: Lead[] = [
      {
        name: query + " - Demo Shop 1",
        address: location,
        phone: "(555) 123-4567",
        rating: 4.2,
        reviews: 45,
        website: null,
      },
      {
        name: query + " - Demo Shop 2",
        address: location,
        phone: "(555) 987-6543",
        rating: 3.8,
        reviews: 12,
        website: null,
      },
    ];
    setTimeout(() => {
      setLeads(demoLeads);
      setLoading(false);
    }, 1000);
  }

  function handleGenerateEmail(lead: Lead) {
    setSelectedBusiness(lead.name);
    setSelectedEmail(
      `Subject: Quick question about ${lead.name}\n\nHi,\n\nI was looking at ${lead.name} on Google Maps and noticed you have ${lead.reviews} reviews but no website to show your work.\n\nWe help local businesses like yours get more clients with a simple website.\n\nWant me to send you a free mockup of how your website would look? No commitment.\n\nWould a quick 10 min call this week work?\n\nBest,\n[Your Name]`
    );
  }

  function handleSend(email: string) {
    setSending(true);
    alert("Email ready to send!\n\n" + email);
    setSending(false);
  }

  return (
    <main className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-4xl mx-auto py-10">
        <h1 className="text-4xl font-bold text-center mb-2">
          Lead Finder 🎯
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Find 100 clients in 10 minutes
        </p>

        <SearchForm onSearch={handleSearch} loading={loading} />

        {leads.length > 0 && (
          <div className="mt-8">
            <h2 className="text-xl font-bold mb-4">
              Found {leads.length} leads without website 🔥
            </h2>
            <div className="grid gap-4">
              {leads.map((lead, i) => (
                <LeadCard
                  key={i}
                  lead={lead}
                  onGenerateEmail={handleGenerateEmail}
                />
              ))}
            </div>
          </div>
        )}

        {selectedEmail && (
          <div className="mt-8">
            <EmailPreview
              email={selectedEmail}
              businessName={selectedBusiness}
              onSend={handleSend}
              sending={sending}
            />
          </div>
        )}
      </div>
    </main>
  );
}