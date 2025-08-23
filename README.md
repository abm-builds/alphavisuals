# AlphaVisuals

A professional videography services website built with modern web technologies, featuring an elegant design and smooth user experience.

## �� About

AlphaVisuals is a professional videography services website that showcases cinematic excellence through motion. The platform provides an immersive experience for potential clients to explore portfolios, learn about services, and get in touch.

## ✨ Features

- **Modern Design**: Elegant, professional aesthetic with sophisticated color scheme
- **Responsive Layout**: Fully responsive design that works on all devices
- **Smooth Animations**: Custom CSS animations and transitions for enhanced UX
- **Video Integration**: Background video support with fallback options
- **Portfolio Showcase**: Dedicated sections for displaying work samples
- **Contact Forms**: Easy-to-use contact forms for client inquiries
- **Dark Theme Support**: Built-in theme switching capabilities

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 3.4
- **UI Components**: Radix UI primitives
- **Forms**: React Hook Form + Zod validation
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Playfair Display)
- **Animations**: Tailwind CSS Animate

## �� Design System

The project uses a carefully crafted color palette:
- **Beige** (#e6e1d6) - Primary background
- **Olive** (#424d3d) - Accent color
- **Dark Green** (#10160f) - Text and dark elements

Typography is handled through the elegant Playfair Display font family, creating a sophisticated and professional appearance.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd alphavisuals
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📁 Project Structure
alphavisuals/
├── app/ # Next.js app directory
│ ├── about/ # About page
│ ├── contact/ # Contact page
│ ├── portfolio/ # Portfolio page
│ ├── globals.css # Global styles
│ ├── layout.tsx # Root layout
│ └── page.tsx # Home page
├── components/ # Reusable components
│ ├── hero.tsx # Hero section
│ ├── navigation.tsx # Navigation component
│ └── ... # Other components
├── public/ # Static assets
├── tailwind.config.ts # Tailwind configuration
└── package.json # Dependencies and scripts


## 🎯 Key Components

- **Hero Section**: Full-screen video background with call-to-action buttons
- **Navigation**: Responsive navigation with smooth transitions
- **Portfolio**: Showcase of videography work
- **Contact Forms**: Professional contact and inquiry forms
- **Featured Work**: Highlighted portfolio pieces

## �� Customization

### Colors
Modify the color scheme in `tailwind.config.ts` under the `colors` section.

### Animations
Custom animations are defined in the same config file under `keyframes` and `animation`.

### Fonts
The project uses Playfair Display as the primary font, configured in the layout file.

## 📱 Responsive Design

The website is fully responsive and optimized for:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🚀 Deployment

The project can be deployed to various platforms:

- **Vercel** (Recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- **Traditional hosting**

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is private and proprietary.

## 📞 Support

For support or inquiries, please use the contact form on the website or reach out through the provided contact information.

---

Built with ❤️ using Next.js and modern web technologies.
