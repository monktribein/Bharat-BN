# BharatBN™ — Complete Hinglish Execution Plan (Kya-Kya Karna Hai)

Ye plan aapke **BharatBN Documentation Pack (01 se 08)** ke sabhi PDFs ko deeply padhkar banaya gaya hai.

> **Sabse Zaroori Rule:** Sab kuch ek saath launch **nahi** karna hai. Pehle **P0 (Foundation)** aur **P1 (MVP)** ship karna hai, uske baad **P2 → P3 → P4** step-by-step roll out hoga.

---

## 1. P0 — Core Foundation (Sabse Pehle Ye Karna Hai)
1. **Universal Entity Engine (`entities` - UUID):** Ek hi canonical table jisme Business, Person, Institution, Gov Office, Association, aur Community sab store honge — **koi duplicate record nahi banega**.
2. **Contextual Auth & RBAC (`user_role_assignments`):** Ek user multiple businesses/associations manage kar sakega; roles territory ya entity ke hisaab se scoped honge.
3. **Admin Console & Audit Logs (`audit_logs`):** Har approval, claim, edit, aur commission change ka immutable record rahega.
4. **URL Registry & WordPress Import Pipeline:** Purane WordPress (`bharatbn.com`) ke IDs/slugs preserve karke `url_registry` me map karna taaki SEO bilkul na gire.

---

## 2. P1 — Initial Launch MVP (Pehli Live Release)
1. **Business Profiles (Normal):** Name, category, location, contact (call/WhatsApp/website), gallery, aur category-specific fields (school, clinic, manufacturer alag-alag).
2. **People Profiles (Hybrid Model):** Bio, education, work experience, awards, media coverage, external links. Cover image aur name/identity text alag rakhenge taaki readability kharab na ho.
3. **Search & Claim/Edit Workflow:** Public search + existing unclaimed profiles ko proof ke saath claim karne ka flow + QC verification.
4. **SEO-Safe Public Pages:** Server-rendered Next.js pages, unique title/H1/canonical URL, split XML sitemaps, aur staging par `noindex`.

---

## 3. P2 — Network, Follows & Public Entities
1. **Follow & Notification Engine:** Ek hi `follows` table se Business aur People dono ko follow kar sakein; approved updates par in-app notifications aur basic feed mile.
2. **Institutions & Public Places:** Temples, ashrams, dharamshalas, parks — clear label ke saath ki page official hai, claimed hai, ya independently compiled.
3. **Associations, Clubs & NGOs:** Office-bearers (President/Secretary/Treasurer) aur member directory jo members ke People Profiles aur Businesses se cross-linked ho.
4. **Government & Designation Tenure (`entity_tenures`):** *District Magistrate — Ghaziabad* jaise designation pages jahan officer badalne par purana record overwrite na ho, balki tenure history save rahe + **mandatory non-government disclaimer** dikhe.

---

## 4. P3 — Monetization, Jobs, B2B & Partner/CSC Network
1. **Premium Business Entitlements:** Premium tier se **Jobs** (vacancies) aur **Used Industrial Equipment / Surplus Assets** (B2B sale listings) unlock honge.
2. **Partner / CSC Dashboard:** Local CSC/computer centres territory-scoped login karke:
   - Customer ki info daalenge → **AI** bio/SEO/FAQs draft karega (AI kabhi fake awards/claims nahi banayega).
   - Operator review karega → HQ manual approval dega → `commission_ledger` me incentive credit hoga.
3. **Configurable Pricing & Refunds:** `plans`, `orders` (idempotent), GST `invoices`, aur refund hone par `commission_ledger` me `reversed` entry.

---

## 5. P4 — Communities, Social Auto-Publishing & Expansion
1. **BharatBN Connect Communities:** City hubs (Noida, Mathura, Haridwar) aur interest groups (education, healthcare, manufacturing) — sirf wahan jahan moderation capacity ho.
2. **Auto-Publishing & Social Promotion:** Admin approval ke baad opt-in social media queue; organic sharing aur paid promotion (`BharatBN Reach`) alag-alag rahenge.
3. **Pay-As-You-Rank SEO:** Signed scope sheet aur legal guardrails ke saath (kabhi bhi "guaranteed Google ranking" promise nahi karna hai).

---

## 6. Pending Decisions (Jo Confirm Karne Hain)
- **Payment Gateway:** Razorpay vs. Cashfree.
- **Final Pricing & Commission Splits:** ₹151 / ₹251 / ₹999 aur ₹20–₹30 CSC incentive ka final unit-economics approval.
- **Verification & Moderation Policy:** Blue tick / verified badge ke exact rules aur Gov/People correction SLA.
- **Fresh WordPress Export:** Migration se pehle latest MySQL + `wp-content/uploads` dump.
![alt text](image.png)