# DevPortfolio - Modern Developer Portfolio

A beautiful, modern, and responsive developer portfolio website built with React, TypeScript, and Tailwind CSS. Features dark/light mode toggle, smooth animations, and a professional design perfect for international hiring standards.

## ✨ Features

- **Modern Design**: Clean, futuristic UI with glassmorphism effects and gradient accents
- **Dark/Light Mode**: Toggle between themes with system preference detection
- **Fully Responsive**: Optimized for all device sizes and screen resolutions  
- **Smooth Animations**: Framer Motion powered animations and scroll-triggered effects
- **Professional Sections**:
  - Hero section with animated background
  - About me with profile image
  - Skills showcase with progress bars
  - Featured projects grid with live demos
  - Timeline-based experience and education
  - Contact form with backend integration
  - Professional footer with social links

- **Performance Optimized**: Fast loading with optimized images and code splitting
- **SEO Ready**: Meta tags, Open Graph, and structured data
- **Accessibility**: WCAG compliant with keyboard navigation and screen reader support

## 🚀 Technology Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS
- **Animations**: Framer Motion
- **Backend**: Hono (Cloudflare Workers)
- **Database**: Cloudflare D1 (SQLite)
- **Deployment**: Ready for GitHub Pages, Vercel, or Netlify
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Space Grotesk, Inter)

## 📦 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/devportfolio.git
   cd devportfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 🎨 Customization

### Personal Information
Edit the following components to add your personal information:

- **Hero Section** (`src/react-app/components/HeroSection.tsx`): Name, title, and intro
- **About Section** (`src/react-app/components/AboutSection.tsx`): Bio, profile image, traits
- **Skills Section** (`src/react-app/components/SkillsSection.tsx`): Technical skills and proficiency
- **Projects Section** (`src/react-app/components/ProjectsSection.tsx`): Featured projects
- **Experience Section** (`src/react-app/components/ExperienceSection.tsx`): Work and education history
- **Contact Section** (`src/react-app/components/ContactSection.tsx`): Contact information and social links

### Styling & Theme
- **Colors**: Modify `tailwind.config.js` for custom color schemes
- **Fonts**: Update Google Fonts imports in `index.html`
- **Animations**: Customize Framer Motion animations in component files
- **Layout**: Adjust responsive breakpoints and spacing in component files

### Images
Replace placeholder images with your own:
- Profile image in About section
- Project screenshots in Projects section
- Update image URLs throughout components

## 🌐 Deployment

### GitHub Pages
1. Update `vite.config.ts` with your repository name as base path
2. Run `npm run build`
3. Deploy the `dist` folder to GitHub Pages

### Vercel/Netlify
1. Connect your repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`

### Custom Domain
1. Add your domain to deployment platform settings
2. Update meta tags in `index.html` with your domain
3. Configure DNS settings

## 📋 Contact Form Setup

The contact form integrates with Cloudflare D1 database. To enable:

1. Set up Cloudflare Workers and D1 database
2. Run database migrations
3. Deploy the worker
4. Update API endpoint in ContactSection component

Alternatively, integrate with:
- **EmailJS** for client-side email sending
- **Formspree** for form handling
- **Netlify Forms** for Netlify deployments
- **Vercel's API routes** for serverless functions

## 🔧 Environment Variables

Create a `.env.local` file for local development:

```env
VITE_API_URL=http://localhost:3000
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or need help customizing the portfolio, feel free to:

- Open an issue on GitHub
- Contact me at hello@alexchen.dev
- Connect with me on LinkedIn

---

**Built with ❤️ by Alex Chen**

*A modern, professional portfolio template for developers and designers.*
