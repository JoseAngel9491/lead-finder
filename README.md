## Lead Finder 🎯

Find 100 clients in 10 minutes.

Search any business on Google Maps, filter the ones WITHOUT a website, and send personalized cold emails automatically.

Built for agencies, freelancers and closers who need clients, not busy work.

## 🚀 What it does

Search: Type "Barbershops in Houston, Texas"
Filter: Shows only businesses WITHOUT website or with less than 100 reviews
Get Data: Name, phone, address, rating, Instagram
AI Email: Generates a personalized cold email for each lead
Send: Send 50 emails/day with one click

No more 10 hours searching on Maps manually.

## 🎯 Who is it for?

- Marketing Agencies looking for local clients
- Freelancers who sell websites, logos, social media
- Closers / SDRs who need fresh leads every day
- Anyone who sells services to local businesses

## 🛠️ Tech Stack

- Frontend: Next.js + Tailwind CSS
- Database: Supabase
- Scraper: Google Places API / Apify
- AI: OpenAI / Groq (for cold emails)
- Email Sender: Resend

## 📦 Quick Start

git clone https://github.com/JoseAngel9491/lead-finder.git
cd lead-finder
npm install
cp .env.example .env
npm run dev

Open localhost:3000

## 🔑 Environment Variables

Create a .env file:

GOOGLE_PLACES_KEY=your_key_here
OPENAI_KEY=your_key_here
RESEND_KEY=your_key_here
SUPABASE_URL=your_url_here
SUPABASE_KEY=your_key_here

## 📁 Project Structure

/app
  /page.tsx -> Main search
  /dashboard/page.tsx -> Saved leads
/components
  /SearchForm.tsx
  /LeadCard.tsx
  /EmailPreview.tsx
/lib
  /scraper.ts -> Google Maps search
  /ai.ts -> AI email generator
  /sender.ts -> Email sender
/supabase
  /schema.sql

## 💰 Pricing

- Free: 20 leads / day
- Pro $29/mo: 500 leads / day + verified emails + unlimited sends

Pro version is for commercial use. Contact for Pro License.

## ⚖️ Legal & CAN-SPAM

This tool only uses PUBLIC data from Google Maps.

# To stay legal:
- Includes unsubscribe link in every email
- Max 50 emails / day per account
- No private data, no scraping of personal emails
- Respect opt-outs immediately

Use responsibly. Spam is not allowed.

## 🗺️ Roadmap

V1 - Search + Filter (DONE)
V2 - AI Email Generator
V3 - Auto Sender with Resend
V4 - Verified Emails + Phone
V5 - CRM + Follow-up automation

## 🤝 Contributing

Fork the repo
Create a branch: git checkout -b feature/new
Commit: git commit -m "Add new feature"
Push and open a Pull Request

## 📄 License

AGPL-3.0 - Free for personal use & learning.

For commercial use without open-sourcing your code, contact for a Pro License.

Made for agencies who need clients, not busy work.

# lead-finder
Find 100 clients in 10 minutes. Search any business on Google Maps, filter the ones without a website, and send personalized cold emails automatically.
