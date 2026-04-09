# Finn Consulting Website

This is the official website for Finn Consulting, a health insurance consultancy company led by CEO Amrit Dhaliwal. The website is built using Next.js and can be deployed on Vercel with minimal configuration.

## Features

- Modern, responsive design
- Interactive UI components
- Contact form with email integration
- SEO optimized
- Fast loading and performance

## Getting Started

### Prerequisites

- Node.js 16.8.0 or newer
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd finn-consulting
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

4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Deployment

### Deploying to Vercel

The easiest way to deploy this website is to use the [Vercel Platform](https://vercel.com/new).

1. Push your code to a Git repository (GitHub, GitLab, BitBucket).
2. Import the project in Vercel.
3. Vercel will automatically detect that you're using Next.js and will set up the build configuration for you.
4. Click "Deploy" and your site will be live in seconds.

### Environment Variables

For the contact form to work correctly, you'll need to set up the following environment variables in your Vercel dashboard:

- `NEXT_PUBLIC_EMAILJS_SERVICE_ID`: Your EmailJS service ID
- `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`: Your EmailJS template ID
- `NEXT_PUBLIC_EMAILJS_USER_ID`: Your EmailJS public key

## Customization

- Edit colors in `tailwind.config.js`
- Update content in the component files
- Replace images in the `public/images` folder

## Technologies Used

- [Next.js](https://nextjs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [React Hook Form](https://react-hook-form.com/)
- [EmailJS](https://www.emailjs.com/)

## Contact

For questions or support, please contact [contact@finnconsulting.co](mailto:contact@finnconsulting.co). 