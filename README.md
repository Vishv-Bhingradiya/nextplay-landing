# NextPlay - Premium AI Music Recommendation Landing Page

A cinematic, futuristic landing page for NextPlay, an AI-powered music recommendation web app. Features an immersive 3D animated neon tubes background with smooth interactions and premium glassmorphic UI.

## 🎨 Design Features

- **Interactive 3D Tubes Background**: Neon tubes that follow cursor movement
- **Premium Glassmorphism**: Modern glass UI with blur effects and transparency
- **Smooth Animations**: Framer Motion for fluid, professional transitions
- **Responsive Design**: Fully responsive from mobile to desktop
- **Dark Luxury Aesthetic**: Deep navy/black with vibrant neon accents

## 🚀 Tech Stack

- **Framework**: Next.js 14+
- **React**: 18+
- **Styling**: Tailwind CSS 3+
- **3D Graphics**: Three.js (via threejs-components)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **TypeScript**: Full type safety

## 📦 Quick Start

```bash
# Clone the repository
git clone https://github.com/Vishv-Bhingradiya/nextplay-landing.git
cd nextplay-landing

# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Landing page
│   └── globals.css         # Global styles
├── components/
│   ├── TubesBackground.tsx # 3D background
│   ├── Navbar.tsx          # Navigation
│   ├── Hero.tsx            # Hero section
│   ├── MusicPlayer.tsx     # Player mockup
│   ├── Features.tsx        # Features
│   ├── HowItWorks.tsx      # Process
│   └── Footer.tsx          # Footer
└── lib/
    └── utils.ts            # Utilities
```

## ✨ Features

✅ Interactive 3D neon tubes background  
✅ Cursor-tracking animations  
✅ Premium glassmorphic UI  
✅ Smooth Framer Motion transitions  
✅ Fully responsive design  
✅ Dark luxury aesthetic  
✅ Click-to-randomize colors  
✅ TypeScript support  

## 🎯 Sections

- **Hero**: Cinematic heading with CTAs and music player mockup
- **Features**: 4 premium feature cards with hover effects
- **How It Works**: 3-step process with timeline
- **Footer**: Links and social media

## 🎨 Color Palette

| Color | Hex | 
|-------|-----|
| Dark Background | `#0a0e27` |
| Neon Pink | `#f967fb` |
| Neon Purple | `#6958d5` |
| Neon Blue | `#00d9ff` |
| Neon Green | `#53bc28` |

## 🔧 Customization

### Colors
Edit the color palette in `tailwind.config.ts`

### Tubes Background
Customize in `src/components/TubesBackground.tsx`

### Animations
Framer Motion animation presets in each component

## 📱 Responsive

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## ♿ Accessibility

- Semantic HTML
- ARIA labels
- Focus states
- High contrast colors (WCAG AA)
- Reduced motion support
- Proper heading hierarchy

## 🚀 Deployment

### Vercel (Recommended)

```bash
git push origin main
# Vercel auto-deploys
```

### Self-Hosted

```bash
npm run build
npm run start
```

## 📚 Resources

- **Three.js Components**: https://www.npmjs.com/package/threejs-components
- **Framer Motion**: https://www.framer.com/motion/
- **Tailwind CSS**: https://tailwindcss.com/
- **Next.js**: https://nextjs.org/docs

## 📝 Notes

- 3D tubes use CDN-loaded library for performance
- Background stays subtle and readable
- All animations respect `prefers-reduced-motion`
- Mobile-optimized for touch interactions

## 🎬 Future Enhancements

- API integration for real recommendations
- User authentication
- Sound effect interactions
- Mobile app version
- Dark/light theme toggle
- Spotify/Apple Music integration

## 📄 License

MIT

---

**NextPlay** - Your Next Song. Predicted Before You Skip. 🎵
