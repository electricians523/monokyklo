# 🎪 Μονόκυκλο — Website

Next.js 14 website για το Μονόκυκλο, σχολή Circus · Dance · Yoga στη Θεσσαλονίκη.

## Δομή αρχείων

```
monokyklo/
├── app/
│   ├── globals.css          # Global styles, fonts, CSS variables
│   ├── layout.tsx           # Root layout + SEO metadata
│   └── page.tsx             # Κεντρική σελίδα — συναρμολογεί όλα τα sections
│
├── components/
│   ├── Navbar.tsx           # Fixed navbar με scroll effect + mobile menu
│   ├── Hero.tsx             # Full-screen hero με rotating unicycle SVG
│   ├── About.tsx            # Πληροφορίες + stats grid
│   ├── Classes.tsx          # 4 κατηγορίες μαθημάτων (dark grid)
│   ├── Schedule.tsx         # Εβδομαδιαίο πρόγραμμα με tabs
│   ├── Contact.tsx          # Contact form + στοιχεία επικοινωνίας
│   └── Footer.tsx           # Footer με navigation + info
│
├── package.json
├── tailwind.config.ts
├── postcss.config.js
├── tsconfig.json
└── README.md
```

## Εγκατάσταση & εκκίνηση

```bash
# 1. Εγκατάσταση dependencies
npm install

# 2. Development server
npm run dev

# 3. Άνοιξε http://localhost:3000
```

## Build για production

```bash
npm run build
npm start
```

## Χρώματα & Design

| Token         | Hex       | Χρήση                        |
|---------------|-----------|------------------------------|
| `--red`       | `#E8392A` | Primary — Hero, accents, CTAs |
| `--red-dark`  | `#C42D1E` | Hover states                 |
| `--cream`     | `#FAF6F0` | Background (About, default)  |
| `--warm`      | `#F2E8D9` | Schedule background          |
| `--charcoal`  | `#1A1A1A` | Classes section, Footer, text |

## Fonts (Google Fonts)
- **Bebas Neue** — Display / Headings
- **Crimson Pro** — Body text
- **Space Mono** — Labels, tags, captions

## Sections
1. **Navbar** — Transparent → opaque on scroll, mobile hamburger
2. **Hero** — Κόκκινο full-screen, SVG unicycle που περιστρέφεται στο scroll
3. **About** — Ιστορία + stats με hover effect
4. **Classes** — Τσίρκο, Χορός, Γιόγκα, Family Circus
5. **Schedule** — Interactive tabs ανά μέρα
6. **Contact** — Form + στοιχεία + Google Maps placeholder
7. **Footer** — Links + info + marquee

## Επόμενα βήματα (προαιρετικά)

- [ ] Σύνδεση form με email service (Resend, EmailJS, Nodemailer)
- [ ] Προσθήκη Google Maps embed στο Contact
- [ ] Γκαλερί φωτογραφιών / βίντεο
- [ ] Blog / Νέα section
- [ ] Πολύγλωσση υποστήριξη (el/en) με next-intl
- [ ] Vercel deployment
