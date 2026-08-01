# Atif Choudhury Website — Setup & Deployment Guide

**Stack:** Next.js 15 · TypeScript · Tailwind CSS 3 · Vercel  
**Domain:** atifchoudhury.com  
**Repository:** orion-spur/atif-choudhury (GitHub)

---

## Part 1 — Running on Your Local Machine

### Step 1: Install Node.js

If you do not already have Node.js installed:

1. Go to **https://nodejs.org**
2. Download the **LTS** version (v22 or later)
3. Run the installer and follow the prompts
4. Verify installation: open Terminal (Mac) or Command Prompt (Windows) and run:
   ```
   node --version
   npm --version
   ```
   You should see version numbers for both.

---

### Step 2: Extract the project files

1. Download the `atif-choudhury.zip` file provided
2. Extract it to a location of your choice, e.g. `~/Projects/atif-choudhury`

---

### Step 3: Install dependencies

Open Terminal, navigate to the project folder, and run:

```bash
cd ~/Projects/atif-choudhury
npm install
```

This will install all required packages (takes 1–2 minutes on first run).

---

### Step 4: Set up environment variables

1. In the project folder, find the file `.env.local.example`
2. **Copy** it and rename the copy to `.env.local`
3. Open `.env.local` in a text editor and fill in your values:

```env
# Site URL
NEXT_PUBLIC_SITE_URL=https://atifchoudhury.com

# Google Calendar API (see Part 3 below for setup instructions)
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@your-project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_KEY_HERE\n-----END PRIVATE KEY-----\n"
GOOGLE_CALENDAR_ID=atif@callingallminds.com

# Azure Communication Services (get from Azure Portal)
AZURE_COMMUNICATION_CONNECTION_STRING=endpoint=https://your-resource.communication.azure.com/;accesskey=YOUR_KEY

# Email addresses
EMAIL_FROM=noreply@atifchoudhury.com
EMAIL_TO=atif@callingallminds.com

# Google Analytics 4 (get from analytics.google.com)
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX

# PostHog (get from app.posthog.com)
NEXT_PUBLIC_POSTHOG_KEY=phc_XXXXXXXXXX
NEXT_PUBLIC_POSTHOG_HOST=https://eu.posthog.com

# AXS Toolbar (add when provided)
NEXT_PUBLIC_AXS_TOOLBAR_API_KEY=
```

> **Important:** Never commit `.env.local` to GitHub. It is already in `.gitignore`.

---

### Step 5: Run the development server

```bash
npm run dev
```

Open your browser and go to: **http://localhost:3003**

You should see the Atif Choudhury website running locally.

---

## Part 2 — Pushing to GitHub with GitHub Desktop

### Step 1: Install GitHub Desktop

Download from **https://desktop.github.com** and sign in with your GitHub account.

---

### Step 2: Create the repository on GitHub

1. Go to **https://github.com/orion-spur**
2. Click **New repository**
3. Name it: `atif-choudhury`
4. Set visibility to **Private**
5. Do **not** initialise with README (we already have files)
6. Click **Create repository**

---

### Step 3: Add the project to GitHub Desktop

1. Open GitHub Desktop
2. Click **File → Add Local Repository**
3. Navigate to your project folder (`~/Projects/atif-choudhury`)
4. Click **Add Repository**

If prompted "This directory does not appear to be a Git repository", click **Create a Repository** instead.

---

### Step 4: Make your first commit

1. In GitHub Desktop, you will see all project files listed as changes
2. In the **Summary** field, type: `Initial commit — Atif Choudhury website`
3. Click **Commit to main**

---

### Step 5: Publish to GitHub

1. Click **Publish repository** (top right)
2. Ensure **Organisation** is set to `orion-spur`
3. Ensure **Keep this code private** is checked
4. Click **Publish Repository**

Your code is now on GitHub at `github.com/orion-spur/atif-choudhury`.

---

## Part 3 — Deploying to Vercel

### Step 1: Connect GitHub to Vercel

1. Go to **https://vercel.com** and sign in
2. Click **Add New → Project**
3. Under **Import Git Repository**, select `orion-spur/atif-choudhury`
4. Click **Import**

---

### Step 2: Configure the project

On the configuration screen:

- **Framework Preset:** Next.js (auto-detected)
- **Root Directory:** `./` (leave as default)
- **Build Command:** `npm run build` (auto-detected)
- **Output Directory:** `.next` (auto-detected)

---

### Step 3: Add environment variables

Before deploying, click **Environment Variables** and add each variable from your `.env.local` file:

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://atifchoudhury.com` |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | Your service account email |
| `GOOGLE_PRIVATE_KEY` | Your private key (paste the full key including `-----BEGIN...`) |
| `GOOGLE_CALENDAR_ID` | `atif@callingallminds.com` |
| `AZURE_COMMUNICATION_CONNECTION_STRING` | Your ACS connection string |
| `EMAIL_FROM` | `noreply@atifchoudhury.com` |
| `EMAIL_TO` | `atif@callingallminds.com` |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Your GA4 ID |
| `NEXT_PUBLIC_POSTHOG_KEY` | Your PostHog key |
| `NEXT_PUBLIC_POSTHOG_HOST` | `https://eu.posthog.com` |
| `NEXT_PUBLIC_AXS_TOOLBAR_API_KEY` | Add when provided |

Click **Deploy**.

---

### Step 4: Add the custom domain

1. Once deployed, go to your project in Vercel
2. Click **Settings → Domains**
3. Add `atifchoudhury.com`
4. Vercel will show you DNS records to add

---

### Step 5: Configure DNS

Log in to your domain registrar (wherever `atifchoudhury.com` is registered) and add:

| Type | Name | Value |
|---|---|---|
| `A` | `@` | `76.76.21.21` |
| `CNAME` | `www` | `cname.vercel-dns.com` |

DNS propagation takes up to 48 hours (usually much faster).

---

## Part 4 — Google Calendar API Setup

### Step 1: Create a Google Cloud project

1. Go to **https://console.cloud.google.com**
2. Create a new project (e.g. "Atif Choudhury Website")
3. Enable the **Google Calendar API**: search for it in the API Library

### Step 2: Create a service account

1. Go to **IAM & Admin → Service Accounts**
2. Click **Create Service Account**
3. Name it (e.g. "atif-website-calendar")
4. Click **Create and Continue**
5. No roles needed — click **Done**

### Step 3: Generate a key

1. Click on the service account you just created
2. Go to **Keys → Add Key → Create new key**
3. Choose **JSON** format
4. Download the JSON file

### Step 4: Extract credentials

Open the downloaded JSON file. You need:
- `client_email` → goes into `GOOGLE_SERVICE_ACCOUNT_EMAIL`
- `private_key` → goes into `GOOGLE_PRIVATE_KEY` (paste the entire key including `-----BEGIN PRIVATE KEY-----`)

### Step 5: Share Atif's calendar

1. Open Google Calendar at **calendar.google.com** (logged in as Atif)
2. Find the calendar you want to use for bookings
3. Click the three dots → **Settings and sharing**
4. Under **Share with specific people**, add the service account email
5. Set permission to **See only free/busy (hide details)**

---

## Part 5 — Azure Communication Services Email Setup

### Step 1: Add the domain

1. In the Azure Portal, go to your Communication Services resource
2. Click **Email → Domains**
3. Add `atifchoudhury.com`
4. Follow the verification steps (adds SPF, DKIM, and DMARC records to your DNS)

### Step 2: Get the connection string

1. In your Communication Services resource
2. Click **Keys**
3. Copy the **Connection string** (Primary)
4. Paste it into `AZURE_COMMUNICATION_CONNECTION_STRING`

---

## Part 6 — Future updates

### Adding new content (articles, talks, etc.)

Edit the file: `src/lib/thinking-data.ts`

Add a new entry to the `thinkingItems` array following the existing pattern. Set `featured: true` to show it on the home page.

### Adding new images

1. Convert to WebP using the optimisation script: `python3 optimise_images.py`
2. Place in `public/images/`
3. Reference in your components as `/images/your-image.webp`

### Deploying updates

After making changes:
1. In GitHub Desktop, review your changes
2. Write a commit message describing what changed
3. Click **Commit to main**
4. Click **Push origin**

Vercel will automatically detect the push and redeploy within 1–2 minutes.

### Adding the AXS Toolbar API key

When you have the API key:
1. In Vercel → Settings → Environment Variables
2. Add `NEXT_PUBLIC_AXS_TOOLBAR_API_KEY` with your key
3. Redeploy (or it will pick up on next push)

---

## Troubleshooting

| Issue | Solution |
|---|---|
| `npm install` fails | Ensure Node.js v18+ is installed |
| Site won't start | Check `.env.local` exists and has no syntax errors |
| Contact form not sending | Verify `AZURE_COMMUNICATION_CONNECTION_STRING` is correct |
| Calendar shows no slots | Check service account has been shared on the calendar |
| Build fails on Vercel | Check all environment variables are set in Vercel dashboard |

For any issues, email **suraj@callingallminds.com**.
