# सूत्र (Sutra) – Voice-First Legal Intake & Compliance Navigator for India's Blue-Collar Workers

> **Scaler Wispr Hackathon – Round 2: Build a Working Voice-First Prototype**  
> **Theme:** Everyday Access for All / Livelihoods & Small Business  
> Empowering 400M+ informal sector workers, gig delivery drivers, and factory laborers to overcome literacy and language barriers, report wage theft, and generate statutory Indian legal notices purely by speaking.

---

## 🌟 The Core Problem
Over **400 million blue-collar and informal laborers** in India suffer from systemic wage theft, illegal pay cuts, and arbitrary dismissals. Because state labor complaint portals and grievance systems are written in complex English legalese, over **90% of wage theft cases go unreported** due to literacy barriers and employer intimidation.

---

## 🎙️ The Voice-First Solution: How Sutra Works
1. **Spoken Intake in Native Dialects**: The worker simply taps the microphone and speaks naturally in conversational Hindi, Hinglish, or regional dialects (e.g. *"Factory ke supervisor ne pichle 15 din ka 8,000 rupaye rokk liya aur dhamki di"*).
2. **Acoustic Noise Filtering**: Engineered for noisy industrial environments (job sites, construction perimeters, heavy traffic).
3. **Intent & Legal Entity Extraction**: Automatically extracts the Employer/Supervisor, Withheld Amount (₹), Unpaid Duration (days/months), and Workplace category.
4. **Statutory Law Mapping**: Matches grievances directly against Indian labor statutes:
   - **The Payment of Wages Act, 1936 (Section 15)** for delayed/withheld wages.
   - **The Minimum Wages Act, 1948 (Section 20)** for underpaid rates.
   - **The Industrial Disputes Act, 1947 (Section 25F)** for arbitrary termination.
   - **The Factories Act, 1948 (Section 59)** for unpaid overtime.
5. **Instant Bilingual Legal Notice**: Automatically drafts formal statutory notices in both Hindi and formal English, with single-tap dispatch to the employer via **WhatsApp** and legal aid helplines (DLSA).

---

## 🐳 One-Command Run (Docker & Docker Compose)

Per Round 2 instructions, this project starts with zero secret keys required:

```bash
# Using Docker Compose (Recommended)
docker compose up --build

# Or direct Docker build
docker build -t sutra-voice-navigator .
docker run -p 3000:3000 sutra-voice-navigator
```

Once running, visit **http://localhost:3000** in your web browser.

---

## 💻 Local Run Without Docker

```bash
# Clone the repository
git clone https://github.com/swatiicfai/Sutra-Voice-Legal-Navigator.git
cd Sutra-Voice-Legal-Navigator

# Run automated test suite (100% Pass)
npm test

# Start the application
npm start
```

---

## 🧪 Automated Testing
Run the zero-dependency test suite covering speech parsing, legal mapping, and notice generation:
```bash
node tests/run-tests.js
```
All **26/26 tests pass** with 100% verification.

---

## 👥 Built by
**Swati Gupta**  
*Scaler Wispr Hackathon 2026 • Round 2 Prototype*
