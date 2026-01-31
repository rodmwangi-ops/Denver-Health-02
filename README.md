# Denver Health Leader Navigator

AI-Powered Employee Relations Guidance for Denver Health Leaders

**University of Denver MBA Social Good Challenge 2026**
- Client: Denver Health (Jill Damman, Tara Rains - Employee Relations)
- Team: Blayke Hranicka (lead), Ruth Mayungu, Tyler Shaffer Colvin, Colson Steier

---

## 💰 THIS IS 100% FREE

- **Vercel hosting:** Free tier
- **Google Gemini API:** Free tier (1,500 requests/day)
- **No credit card required**

---

## 🚀 Deploy in 10 Minutes

### Step 1: Get Your FREE Google API Key (2 minutes)

1. Go to [aistudio.google.com](https://aistudio.google.com)
2. Sign in with your Google account
3. Click **"Get API Key"** in the left sidebar
4. Click **"Create API Key"**
5. Select **"Create API key in new project"**
6. **COPY THE KEY** - it looks like `AIzaSy...`

✅ That's it! No credit card. No billing setup. Completely free.

### Step 2: Upload to GitHub (3 minutes)

1. Go to [github.com](https://github.com) and sign in (or create account)
2. Click the **"+"** icon (top right) → **"New repository"**
3. Name it: `denver-health-navigator`
4. Click **"Create repository"**
5. On the next page, click **"uploading an existing file"**
6. Drag ALL the files from your unzipped folder into the browser
7. Click **"Commit changes"**

### Step 3: Deploy on Vercel (5 minutes)

1. Go to [vercel.com](https://vercel.com)
2. Click **"Sign Up"** → **"Continue with GitHub"**
3. Click **"Add New..."** → **"Project"**
4. Find `denver-health-navigator` and click **"Import"**
5. **ADD YOUR API KEY:**
   - Scroll to **"Environment Variables"**
   - Name: `GOOGLE_API_KEY`
   - Value: Paste your Google API key from Step 1
   - Click **"Add"**
6. Click **"Deploy"**

🎉 **Your app is live!** You'll get a URL like `denver-health-navigator.vercel.app`

---

## 📁 Project Structure

```
denver-health-navigator/
├── api/
│   └── chat.js          # Backend API (calls Google Gemini)
├── data/
│   └── knowledge-base.js # Denver Health documents (searchable)
├── public/
│   └── index.html       # Frontend (React app)
├── package.json
├── vercel.json          # Vercel configuration
└── README.md
```

---

## 📚 Knowledge Base Includes

All Denver Health documents are embedded and searchable:

- **Leadership Norms** (Alignment, Accountability, Team, Respect)
- **Coaching Model** (4 Cs: Connect, Communicate, Commit, Celebrate)
- **ABP Policy** (Expectation Setting → Reminder 1 → Reminder 2 → Suspension)
- **PIP Guidelines** (Performance Improvement Plans with SMART goals)
- **Administrative Leave** (Scripts and procedures)
- **Feedback Framework** (6 Core Competencies)
- **LEAD Process** (Performance management)
- **Decision Support** (When to act alone vs. involve HR)
- **Documentation Best Practices**
- **Common Leader Mistakes**

---

## 🔧 Local Development (Optional)

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Set environment variable
export GOOGLE_API_KEY=your_key_here

# Run locally
vercel dev
```

Open http://localhost:3000

---

## 🎨 Customization

### Change Branding
Edit `public/index.html`:
- Colors: Search for `sky-` and `blue-` classes
- Logo: Replace the 🏥 emoji
- Footer: Update organization names

### Add More Documents
Edit `data/knowledge-base.js`:
1. Add new chunks to the `chunks` array
2. Include relevant `tags` for search

---

## 📊 Free Tier Limits

| Service | Free Limit | Enough For |
|---------|------------|------------|
| **Vercel** | 100k requests/month | ✅ Demo + rollout |
| **Google Gemini** | 1,500 requests/day | ✅ ~50 users/day |

---

## 🔒 Security

- API key stored securely in Vercel (never exposed to users)
- All API calls go through your backend
- No user data is stored

---

## ❓ Troubleshooting

**"API error" when using the app:**
- Go to Vercel → Your project → Settings → Environment Variables
- Make sure `GOOGLE_API_KEY` is set correctly
- Click "Redeploy" from Deployments tab

**"Build failed":**
- Make sure all files are uploaded including folders
- Check that `package.json` is in the root

---

## 📞 Support

- Technical questions: [Your team contact]
- Denver Health: Jill Damman, Tara Rains (Employee Relations)

---

Created for Denver Health as part of the University of Denver MBA Social Good Challenge 2026.
