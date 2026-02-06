# Trivikram Varma - Portfolio Website

A modern, responsive, and animated portfolio website showcasing projects, skills, and experience.

## ✨ Features

- 🎨 Modern dark theme with glassmorphism design
- 🎬 Smooth animations using Framer Motion
- 📱 Fully responsive mobile-first design
- ⚡ Fast performance with Vite
- 🎯 Type-safe with React best practices
- 💼 Professional project showcase
- 📧 Contact form with validation
- 🚀 Easy deployment to Vercel/Netlify

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Icons** - Icon library
- **React Type Animation** - Typing effects

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/trivikram17/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## 🚀 Deployment

### Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

### Netlify

1. Build the project:
```bash
npm run build
```

2. Deploy the `dist` folder to Netlify

### GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to package.json:
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

3. Deploy:
```bash
npm run deploy
```

## 📁 Project Structure

```
portfolio/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   └── ScrollToTop.jsx
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.js       # Vite configuration
└── tailwind.config.js   # Tailwind configuration
```

## 🎨 Customization

### Colors

Edit `tailwind.config.js` to change the color scheme:

```javascript
colors: {
  primary: '#0a0a0f',
  secondary: '#1a1a2e',
  accent: '#6366f1',
  accentLight: '#818cf8',
  neon: '#00f2ff',
}
```

### Content

Update the following files to customize content:

- `src/components/Hero.jsx` - Hero section
- `src/components/About.jsx` - About & education
- `src/components/Skills.jsx` - Skills list
- `src/components/Projects.jsx` - Project details
- `src/components/Contact.jsx` - Contact information

## 📧 Contact Form Setup

The contact form is currently set to demo mode. To enable email functionality:

1. Use EmailJS:
   - Sign up at [emailjs.com](https://www.emailjs.com/)
   - Create a service and template
   - Update `Contact.jsx` with your service ID

2. Or use a backend service like:
   - Formspree
   - Web3Forms
   - Your own API

## 🎭 Animation Details

All animations are powered by Framer Motion:

- **Hero Section**: Text reveal, typing animation, floating elements
- **Scroll Animations**: Fade-in and slide-up on scroll
- **Hover Effects**: Scale, color, and shadow transitions
- **Staggered Lists**: Sequential animation for skills and projects
- **Page Elements**: Smooth transitions throughout

## 📄 License

MIT License - feel free to use this template for your own portfolio!

## 👨‍💻 Author

**Trivikram Varma**
- GitHub: [@trivikram17](https://github.com/trivikram17)
- Email: trivikramvarma@example.com

---

Built with ❤️ using React, Tailwind CSS, and Framer Motion
