# सूत्र (Sutra) — Voice-First Legal Navigator for India's Blue-Collar Workers

> **Scaler Wispr Hackathon — Round 2: Build a Working Voice-First Prototype**
> **Theme:** Everyday Access for All / Livelihoods & Small Business

[![Live App](https://img.shields.io/badge/🌐_Live_App-GitHub_Pages-2ea44f?style=for-the-badge)](https://swatiicfai.github.io/Sutra-Voice-Legal-Navigator/)
[![Demo Video](https://img.shields.io/badge/▶_Demo_Video-YouTube-FF0000?style=for-the-badge)](https://youtu.be/FUn9T2A8ovA)
[![Tests](https://img.shields.io/badge/Tests-26%2F26_Passing-brightgreen?style=for-the-badge)](#testing)
[![Docker](https://img.shields.io/badge/Docker-docker_compose_up-2496ED?style=for-the-badge&logo=docker)](https://hub.docker.com)

---

## 🔗 Quick Links

| Resource | URL |
|---|---|
| 🌐 **Live App** | https://swatiicfai.github.io/Sutra-Voice-Legal-Navigator/ |
| ▶ **Demo Video** | https://youtu.be/FUn9T2A8ovA |
| 📦 **GitHub Repo** | https://github.com/swatiicfai/Sutra-Voice-Legal-Navigator |

---

## 🌟 The Core Problem

Over **500 million blue-collar and informal laborers** in India suffer from systemic wage theft, illegal pay cuts, and arbitrary dismissals. Because state labor complaint portals and grievance systems are written in complex English legalese, over **90% of wage theft cases go unreported** due to literacy barriers and employer intimidation.

---

## 🎙️ The Voice-First Solution: How Sutra Works

1. **Spoken Intake in Native Dialects**: The worker taps the microphone and speaks naturally in conversational Hindi, Hinglish, or regional dialects (e.g. *"Factory ke supervisor ne pichle 15 din ka 8,000 rupaye rokk liya aur dhamki di"*).
2. **Acoustic Noise Filtering**: Engineered for noisy industrial environments (job sites, construction perimeters, heavy traffic).
3. **Intent & Legal Entity Extraction**: Automatically extracts Employer/Supervisor, Withheld Amount (₹), Unpaid Duration (days/months), and Workplace category.
4. **Statutory Law Mapping**: Matches grievances directly against Indian labor statutes:
   - **Payment of Wages Act, 1936 (Section 15)** — delayed/withheld wages
   - **Minimum Wages Act, 1948 (Section 20)** — underpaid rates
   - **Industrial Disputes Act, 1947 (Section 25F)** — arbitrary termination
   - **Factories Act, 1948 (Section 59)** — unpaid overtime
5. **Instant Bilingual Legal Notice**: Drafts formal statutory notices in Hindi and English, with single-tap dispatch via **WhatsApp**.

---

## 🐳 One-Command Run (Docker & Docker Compose)

No secret keys required. Zero dependencies to install manually.

```bash
# Clone and run
git clone https://github.com/swatiicfai/Sutra-Voice-Legal-Navigator.git
cd Sutra-Voice-Legal-Navigator
docker compose up --build
```

Then open **http://localhost:3000** in your browser.

---

## 💻 Local Run Without Docker

```bash
git clone https://github.com/swatiicfai/Sutra-Voice-Legal-Navigator.git
cd Sutra-Voice-Legal-Navigator

# Run tests
npm test

# Start the app
npm start
# → http://localhost:3000
```

---

## 🧪 Testing

```bash
node tests/run-tests.js
```

All **26/26 tests pass** — covering wage calculation, overtime, termination, harassment, and safety scenarios.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js 20 (zero npm dependencies) |
| Voice | Web Speech API — Hindi (`hi-IN`) + Hinglish |
| Legal Engine | Custom NLP + statutory lookup (`src/legal-engine.js`) |
| Voice Parser | Acoustic entity extraction (`src/voice-parser.js`) |
| Frontend | Vanilla JS PWA — offline capable, mobile-first |
| Deployment | Docker / GitHub Pages |
| CI/CD | GitHub Actions → auto-deploy to Pages |

---

## 📊 Key Metrics

- **2,459+** lines of production code
- **26/26** automated tests passing
- **< 3 sec** API response time
- **4** major Indian labour laws covered
- **0** required API keys or secrets

---

## 👩‍💻 Built by

**Swati Gupta**
*Scaler Wispr Hackathon 2026 • Round 2 Prototype*
