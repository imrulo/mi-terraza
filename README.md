# Mi Terraza - Cuba en Belgrado (Next.js Version)

Modern, high-performance website for "Mi Terraza", built with Next.js 15, Tailwind CSS v4, and Framer Motion.

## Tech Stack

-   **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
-   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
-   **Animations**: [Framer Motion](https://www.framer.com/motion/)
-   **Icons**: [Lucide React](https://lucide.dev/)
-   **Fonts**: Montserrat & Dancing Script (via `next/font/google`)

## Getting Started

1.  Install dependencies:

    ```bash
    npm install
    ```

2.  Run the development server:

    ```bash
    npm run dev
    ```

3.  Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

-   `src/app`: App Router pages and layouts.
-   `src/components`: Reusable UI components (Hero, Navbar, etc.).
-   `src/app/globals.css`: Global styles and Tailwind configuration.

## Deployment on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

1.  Push this code to a Git repository (GitHub/GitLab/Bitbucket).
2.  Import the project into Vercel.
3.  Vercel will automatically detect Next.js and deploy.

## Customization

-   **Colors**: Defined in `src/app/globals.css` as CSS variables.
-   **Images**: Update `src/components/Hero.tsx` and others with real assets.
-   **Content**: Edit text directly in the components in `src/components/`.
