# Daimyo713 Portfolio

A professional portfolio built with Next.js 14 App Router and Tailwind CSS inspired by AWS design aesthetics.

## Features

- Hero-driven landing page with call-to-actions
- Projects grid backed by Prisma ORM
- Hybrid blog combining Markdown posts with database content
- Learning notes journal with public/private visibility
- Contact form integrated with Formspree and interactive Leaflet geolocation map
- Secure admin dashboard protected by NextAuth with CRUD for projects, posts, and notes
- Auto-generated sitemap and RSS feed

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create an environment file:

   ```bash
   cp .env.example .env
   ```

   Update the values, including `NEXTAUTH_SECRET` and Formspree endpoint if needed.

3. Initialize the database:

   ```bash
   npx prisma migrate dev
   ```

4. Run the development server:

   ```bash
   npm run dev
   ```

Visit [http://localhost:3000](http://localhost:3000) to view the site. Access the admin dashboard at `/admin` using the credentials defined in the environment file.

## Deployment

The project is ready for deployment on Vercel or AWS Amplify. Ensure the environment variables are configured and the Prisma database connection is accessible in your chosen environment.
