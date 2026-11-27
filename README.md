# StudioNest — Find Your Creative Space

StudioNest is a peer-to-peer creative studio marketplace where photographers, filmmakers, podcasters, musicians, and other creators can discover and book professional creative spaces.

## Live Website

- Client: **ADD YOUR DEPLOYED CLIENT URL**
- Server: **ADD YOUR DEPLOYED SERVER URL**

## Examiner Credentials

- Email: **ADD TEST ACCOUNT EMAIL**
- Password: **ADD TEST ACCOUNT PASSWORD**

## Features

- Responsive homepage with hero slider, featured studios, categories, a four-step How It Works, Host Guarantee and About sections.
- Studio details page with an image gallery carousel, amenities and star-rated reviews.
- Light and dark theme toggle saved in the browser.
- Email/password registration with password validation, and Google authentication.
- Create, view, update, and delete studio listings, with image upload or image URL.
- Search and category filtering with empty states.
- Hourly booking system with automatic double-booking prevention.
- My Listings and My Bookings dashboards, with booking cancellation.
- Authenticated API calls: the JWT is minted on the server and stored in an HTTPOnly cookie, so browser JavaScript never sees the token.
- Private routes protected with Next.js `proxy.js`.
- Sonner toast notifications, branded loading screen and custom 404 page.

## Technology Stack

- Next.js App Router and JavaScript.
- Tailwind CSS 4 and shadcn/ui.
- Better Auth, MongoDB Adapter and JWT.
- Express.js and MongoDB.
- Sonner for notifications, Swiper.js for the hero slider.

## Local Setup

1. Clone the client repository and run `npm install`.
2. Create `.env.local` with the variables below.
3. Configure Google OAuth credentials.
4. Start the Express server (see the server repository).
5. Run `npm run dev` and visit http://localhost:3000.

## Environment Variables

Client:

- `NEXT_PUBLIC_API_URL`
- `NEXT_PUBLIC_BETTER_AUTH_URL`
- `BETTER_AUTH_URL`
- `BETTER_AUTH_SECRET`
- `MONGODB_URI`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `NEXT_PUBLIC_IMGBB_API_KEY`

Server:

- `MONGODB_URI`
- `CLIENT_URL`
- `PORT`
