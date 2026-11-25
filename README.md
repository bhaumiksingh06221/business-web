# 🏔️ Pinnacle Himalayas — Travel & Tour Website

**A fully responsive, modern travel website for curated Himachal Pradesh & Uttarakhand tour packages**, built with React, Vite.js, and Tailwind CSS v4.

---

## ✨ Features

- 🗺️ **8 handcrafted tour packages** – Manali, Spiti Valley, Kasol, Kedarnath, Rishikesh, Auli, Nainital, Jibhi
- 🔍 **Smart Search Bar** – filter by state, destination, season, and traveler count
- 🏔️ **Himachal Pradesh & Uttarakhand** state filter toggle
- 🃏 **Glassmorphic Tour Cards** – matching the reference design aesthetic
- 📋 **Day-wise Itinerary Modal** – with image gallery, inclusions, and booking CTA
- 📝 **Booking Reservation Form** – calculates 20% advance with instant reference number
- 🏖️ **Popular Destinations Grid** – 6 clickable destination cards
- ⭐ **Verified Traveler Reviews** section
- ❓ **FAQ Accordion** – common pre-booking questions
- 🌐 **Multi-page routing** – Landing, Login, About, Tours (React Router v6)
- 📱 **Fully Responsive** – mobile, tablet, and desktop optimized
- 💬 **WhatsApp Integration** – direct chat link for instant inquiries
- 🔒 **Login Page** with demo credentials

---

## 🛠️ Tech Stack

| Technology       | Version | Purpose                        |
|-----------------|---------|--------------------------------|
| React           | 19.x    | UI Framework                   |
| Vite            | 8.x     | Build Tool & Dev Server        |
| Tailwind CSS    | 4.x     | Utility-first CSS              |
| React Router    | 6.x     | Multi-page routing             |
| Lucide React    | Latest  | Icon Library                   |

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/vaidiksingh54-web/business-web.git
cd business-web
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment variables
```bash
cp .env.example .env.local
# Edit .env.local with your own values
```

### 4. Run development server
```bash
npm run dev
```
Opens at `http://localhost:5173`

### 5. Build for production
```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
business-web/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── HeroSearch.jsx
│   │   ├── PackageCard.jsx
│   │   ├── TourModal.jsx
│   │   ├── BookingModal.jsx
│   │   ├── FeaturedSections.jsx
│   │   └── Footer.jsx
│   ├── pages/
│   │   ├── Landing.jsx
│   │   ├── Login.jsx
│   │   └── About.jsx
│   ├── data/
│   │   └── travelData.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env.example
├── .gitignore
├── vite.config.js
├── package.json
└── README.md
```

---

## 🌍 Available Pages

| Route      | Description                               |
|-----------|-------------------------------------------|
| `/`        | Landing hero page                         |
| `/home`    | Full tours listing with filters           |
| `/login`   | Login page (demo@pinnaclehimalayas.com / demo123) |
| `/about`   | About the company                         |

---

## 📄 License

[MIT](LICENSE) © 2026 Pinnacle Himalayas Travel Co.
