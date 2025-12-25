# Greek Luxury Transfers - Premium Chauffeur Service Website

A modern, professional Next.js website for a Greek transfer company, inspired by Blacklane's sleek design and user experience.

## Features

- ✅ **Modern Design**: Clean, professional interface inspired by Blacklane
- ✅ **Fully Responsive**: Optimized for all devices (mobile, tablet, desktop)
- ✅ **Booking System**: Intuitive booking form with one-way and hourly options
- ✅ **Service Pages**: Detailed pages for all services
- ✅ **Route Cards**: Popular transfer routes with distances and duration
- ✅ **SEO Optimized**: Built with Next.js for excellent SEO performance
- ✅ **Fast Performance**: Server-side rendering and optimized images
- ✅ **TypeScript**: Type-safe development

## Tech Stack

- **Framework**: Next.js 15.5.9
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Images**: Next.js Image optimization
- **Fonts**: Google Fonts (Inter)

## Installation & Setup

### Prerequisites

- Node.js 18.0 or higher
- npm or yarn

### Step 1: Install Dependencies

```bash
npm install --legacy-peer-deps
```

or

```bash
yarn install
```

### Step 2: Run Development Server

```bash
npm run dev
```

or

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Step 3: Build for Production

```bash
npm run build
npm start
```

or

```bash
yarn build
yarn start
```

## Project Structure

```
greek-transfers/
├── app/
│   ├── layout.tsx           # Root layout with navigation & footer
│   ├── page.tsx             # Homepage
│   ├── globals.css          # Global styles
│   └── services/
│       └── airport-transfers/
│           └── page.tsx     # Airport transfers service page
├── components/
│   ├── Navigation.tsx       # Main navigation bar
│   ├── Footer.tsx           # Footer with links
│   ├── BookingForm.tsx      # Booking form component
│   ├── ServiceCard.tsx      # Service display cards
│   └── RouteCard.tsx        # Route display cards
├── public/                  # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── next.config.js
```

## Customization Guide

### 1. Update Branding

**Change company name:**
- Edit `components/Navigation.tsx` - Update "GREEK TRANSFERS" logo
- Edit `app/layout.tsx` - Update metadata title
- Edit `components/Footer.tsx` - Update copyright text

### 2. Change Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  primary: {
    DEFAULT: '#000000',  // Change to your brand color
    light: '#1a1a1a',
  },
  accent: {
    DEFAULT: '#0066cc',  // Change accent color
    hover: '#0052a3',
  },
}
```

### 3. Update Images

Replace Unsplash URLs in:
- `app/page.tsx` - Hero image and service images
- `app/services/airport-transfers/page.tsx` - Service page images

**Recommended**: Add your own images to `/public/images/` folder

### 4. Modify Services

Edit `app/page.tsx` to add/remove services in the services grid.

### 5. Add More Pages

Create new pages in the `app` directory:

```bash
app/
  about/
    page.tsx
  contact/
    page.tsx
  business/
    page.tsx
```

### 6. Update Routes

Edit route data in `app/page.tsx` to match your actual routes.

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Click "Deploy"

Vercel automatically detects Next.js and configures everything!

### Deploy to Other Platforms

You can also deploy to:
- **Netlify**: Full Next.js support
- **AWS Amplify**: Enterprise-grade hosting
- **Railway**: Simple deployment
- **DigitalOcean App Platform**: Managed hosting

## Key Features Explained

### Booking Form
The booking form (`components/BookingForm.tsx`) includes:
- Toggle between "One way" and "By the hour"
- Location inputs for pickup and destination
- Date and time selectors
- Search button to initiate booking

### Navigation
- Responsive mobile menu
- Dropdown for services
- Language selector
- Sign-in link

### Service Cards
Reusable cards that display:
- Service image
- Title and description
- "Learn more" link with hover effects

### Route Cards
Display popular routes with:
- From/To locations
- Duration and distance
- Direct booking links

## Performance Optimizations

- ✅ **Image Optimization**: Next.js automatic image optimization
- ✅ **Code Splitting**: Automatic by Next.js
- ✅ **Server-Side Rendering**: Fast initial page loads
- ✅ **CSS Purging**: Tailwind removes unused CSS in production
- ✅ **Lazy Loading**: Components load as needed

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## SEO Features

- Meta tags configured in `app/layout.tsx`
- Semantic HTML structure
- Fast page loads (Core Web Vitals optimized)
- Mobile-friendly design
- Structured data ready (can be added)

## Adding New Features

### Add a new service page:

1. Create folder: `app/services/your-service/`
2. Add `page.tsx` file
3. Copy structure from `airport-transfers/page.tsx`
4. Customize content

### Add contact form:

1. Install form library: `npm install react-hook-form`
2. Create `app/contact/page.tsx`
3. Add form component with validation

### Add booking backend:

1. Create API routes in `app/api/`
2. Connect to your booking system
3. Add database integration (Supabase, MongoDB, etc.)

## Environment Variables

Create `.env.local` for sensitive data:

```env
NEXT_PUBLIC_API_URL=your_api_url
NEXT_PUBLIC_GOOGLE_MAPS_KEY=your_maps_key
```

## Troubleshooting

### "Module not found" errors
```bash
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### Port 3000 already in use
```bash
npm run dev -- -p 3001
```

### Build fails
```bash
rm -rf .next
npm run build
```

## Support & Documentation

- **Next.js Docs**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **React**: https://react.dev

## License

This project is provided as-is for your use. Customize and deploy as needed.

## Credits

- Design inspired by Blacklane
- Images from Unsplash (replace with your own)
- Built with Next.js, React, and Tailwind CSS

---

**Ready to customize?** Start by updating the branding in `components/Navigation.tsx` and `app/layout.tsx`!

**Questions?** Check the Next.js documentation or Tailwind CSS guides.
