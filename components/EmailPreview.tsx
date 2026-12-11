// components/EmailPreview.tsx
"use client";

import { useState } from "react";

type Props = {
  email: string;
  businessName: string;
  onSend: (email: string) => void;
  sending: boolean;
};

export default function EmailPreview({
  email,
  businessName,
  onSend,
  sending,
}: Props) {
  const [editedEmail, setEditedEmail] = useState(email);

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h3 className="font-bold text-lg mb-2">
        Email for {businessName}
      </h3>
      <p className="text-xs text-gray-500 mb-3">
        You can edit it before sending
      </p>

      <textarea
        value={editedEmail}
        onChange={(e) => setEditedEmail(e.target.value)}
        rows={10}
        className="w-full border rounded-lg p-3 text-sm"
      />

      <button
        onClick={() => onSend(editedEmail)}
        disabled={sending}
        className="mt-4 w-full bg-green-600 text-white p-3 rounded-lg font-bold hover:bg-green-700 disabled:opacity-50"
      >
        {sending ? "Sending..." : "Send Email →"}
      </button>
    </div>
  );
}