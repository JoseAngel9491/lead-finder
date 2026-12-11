// lib/ai.ts
// This file generates personalized cold emails with AI

import { Lead } from "./scraper";

export async function generateColdEmail(lead: Lead): Promise<string> {
  const apiKey = process.env.OPENAI_KEY;

  if (!apiKey) {
    // If no AI key, return a template email
    return getTemplateEmail(lead);
  }

  const prompt = `Write a short cold email in English for a local business.

Business name: ${lead.name}
Address: ${lead.address}
Rating: ${lead.rating} stars, ${lead.reviews} reviews
Website: ${lead.website || "No website"}

We sell websites for local businesses. The email must be:
- Short, max 100 words
- Friendly, not spammy
- Mention that we noticed they have no website / few reviews
- Offer a free mockup
- End with a question to book a call
- Include [Your Name] at the end`;

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 250,
    }),
  });

  const data = await res.json();
  const email = data.choices?.[0]?.message?.content;

  if (!email) {
    return getTemplateEmail(lead);
  }

  return email;
}

function getTemplateEmail(lead: Lead): string {
  return `Subject: Quick question about ${lead.name}

Hi,

I was looking at ${lead.name} on Google Maps and noticed you have ${lead.reviews} reviews but no website to show your work.

We help local businesses like yours get more clients with a simple website.

Want me to send you a free mockup of how your website would look? No commitment.

Would a quick 10 min call this week work?

Best,
[Your Name]`;
}