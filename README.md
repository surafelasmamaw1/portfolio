# Personal Portfolio

A modern, production-ready personal portfolio website built with Next.js, Tailwind CSS, Framer Motion, and Prisma.

## Tech Stack

### Frontend
- **Next.js 15** - React framework
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **React Hook Form** - Form handling
- **Zod** - Validation

### Backend
- **Next.js API Routes** - Serverless API
- **Prisma ORM** - Database ORM
- **SQLite** - Database

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn or pnpm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
Create a `.env` file in the root directory:
```env
DATABASE_URL="file:./dev.db"
```

3. Set up Prisma:
```bash
npx prisma generate
npx prisma db push
```

4. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

## Project Structure

```
.
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts        # Contact form API
│   ├── projects/
│   │   └── page.tsx            # Projects page
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Home page
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Navigation bar
│   │   └── BackToTop.tsx       # Back to top button
│   ├── projects/
│   │   └── ProjectCard.tsx     # Project card component
│   ├── sections/
│   │   ├── Hero.tsx            # Hero section
│   │   ├── About.tsx           # About section
│   │   ├── Projects.tsx        # Projects section
│   │   ├── Contact.tsx         # Contact section
│   │   └── Footer.tsx          # Footer
│   └── ui/
│       ├── Button.tsx          # Reusable button
│       ├── Container.tsx       # Container component
│       ├── SectionHeading.tsx  # Section heading
│       └── Tag.tsx             # Tag component
├── lib/
│   ├── prisma.ts               # Prisma client
│   └── zodSchemas.ts           # Zod validation schemas
├── prisma/
│   └── schema.prisma           # Prisma schema
├── public/                     # Static assets
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## Features

- 🎨 Custom design with calm color palette
- 📱 Fully responsive
- ✨ Smooth animations with Framer Motion
- 📧 Contact form with validation and database storage
- 📄 Resume download button
- 📱 Mobile-friendly navigation
- 📈 SEO optimized
- ⚡ Performance focused

## Customization

### Update Content
- Replace placeholder text in components (name, projects, contact info)
- Add custom logo SVG in `Navbar.tsx`
- Update color palette in `tailwind.config.ts`

### Add Projects
Add your projects in `components/sections/Projects.tsx`

### Update Styles
Modify `tailwind.config.ts` to customize design tokens

## Deployment

### Vercel
The easiest way to deploy is using [Vercel](https://vercel.com/):

1. Push your code to GitHub
2. Import your repository in Vercel
3. Set environment variables (DATABASE_URL)
4. Deploy!

Don't forget to run Prisma migrations in your deployment pipeline.

## Scripts

```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run format       # Format files with Prettier
```

## License

MIT
