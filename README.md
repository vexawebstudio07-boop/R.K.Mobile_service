# RK.Mobile service — Official Website (Nagercoil)

Production-ready, zero-budget (₹0 hosting) website for **RK.Mobile service** at **WCC College Road, Near Mani Medai, Nagercoil – 629001**.

## Repository Structure

```text
├── index.html                           # Complete production website + Owner Portal + RK Diagnostic AI
├── assets/
│   ├── before-screen.webp               # Optimized Before restoration visual
│   ├── after-screen.webp                # Optimized After restoration visual
│   └── motherboard-lab.webp             # Optimized Motherboard micro-soldering visual
├── sitemap.xml                          # Search engine sitemap
├── robots.txt                           # Search crawler rules
├── .gitignore
├── README.md
├── RK_MOBILE_PREMIUM_UPGRADE_PLAN.md    # Phase 0 Audit & Upgrade Plan
├── RK_MOBILE_IMPLEMENTATION_REPORT.md   # Completed Features & Architecture Report
└── RK_MOBILE_FINAL_QA_REPORT.md         # Testing, Security & Deployment Readiness Report
```

## Quick Upload to GitHub & Free Hosting (GitHub Pages)

1. Create a new repository on GitHub (e.g., `rk-mobile-service`).
2. Extract this zip and upload **all files and the `assets/` folder** to the root of the repository (or push via Git).
3. Go to **Settings → Pages → Build and deployment → Source: Deploy from a branch → `main` / `/ (root)` → Save**.
4. Your site will be live with free HTTPS in ~1 minute.

## Before Final Client Handover

- **Live Shop Number**: Configured across the entire site for `+91 82208 88333` (`918220888333`).
- **Owner Portal Login**: Default password is `rk@2026` (changeable anytime in **Owner Portal → Tab 04**).
- **SEO & Domain**: Replace `https://rkmobileservice.in/` in `sitemap.xml` and `robots.txt` with your live URL, and uncomment the Google Search Console meta tag in `index.html`.

## Optional: Enable Live Gemini AI on Vercel (Free & Secure)

1. Import this GitHub repository on [vercel.com](https://vercel.com) (Hobby Free plan).
2. Open **Project Settings → Environment Variables** and add:
   - **Key**: `GEMINI_API_KEY`
   - **Value**: Your Gemini API key from Google AI Studio
3. Click **Save** and **Redeploy**. `api/chat.js` will securely power **RK Diagnostic AI** on the server while keeping your key hidden (and automatically falls back to the built-in diagnostic engine if no key is configured).
