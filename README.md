# JR's Grooming Lounge Website

A professional website for JR's Grooming Lounge, a celebrity barber in Oakland, California.

## Features

- **Hero Section**: Eye-catching landing page with navigation
- **About Section**: Information about JR and his celebrity clientele
- **Gallery**: Showcase of celebrity client work
- **Booking System**: Appointment booking with 50% deposit requirement ($25 deposit for $50 haircuts)
- **Responsive Design**: Mobile-friendly layout
- **Modern UI**: Professional design with Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Home page
│   └── globals.css     # Global styles
├── components/
│   ├── Hero.tsx        # Hero/landing section
│   ├── About.tsx       # About section
│   ├── Gallery.tsx     # Gallery section
│   ├── Booking.tsx     # Booking form
│   └── Footer.tsx      # Footer with contact info
└── package.json
```

## Booking System

The booking system requires:
- 50% deposit ($25) for $50 haircuts
- Full contact information
- Preferred date and time
- Service selection

## Instagram Integration

The gallery section includes placeholder images. To integrate with Instagram (@cutsbyjr), you'll need to:
1. Set up Instagram Basic Display API or use a service like Instagram Feed
2. Replace placeholder images in `components/Gallery.tsx`

## Build for Production

```bash
npm run build
npm start
```

## Technologies Used

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS

