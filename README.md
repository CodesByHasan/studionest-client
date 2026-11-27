# StudioNest — Find Your Creative Space

StudioNest is a peer-to-peer creative studio marketplace where photographers, filmmakers, podcasters, musicians and other creators can discover, filter and book professional creative spaces, while studio owners can list and manage their own spaces.

## Live Website

- Live Site: https://studionest-client.vercel.app
- Client Repository: https://github.com/CodesByHasan/studionest-client
- Server Repository: https://github.com/CodesByHasan/studionest-server
- Server API: **https://studionest-server.vercel.app**

## Examiner Credentials

- Email: **ADD TEST ACCOUNT EMAIL**
- Password: **ADD TEST ACCOUNT PASSWORD**

(Google login is also available on the Login and Register pages.)

## Features

- Responsive, sticky navbar with active route indicators, user avatar dropdown (Dashboard, Add New Studio, My Studio Listings, My Bookings, Logout) and a footer with newsletter and social links (including the new X logo).
- Home page with a 3-slide Swiper.js hero slider, 6 featured studios fetched from MongoDB, browse-by-category cards, a four-step "How Booking Works" section and a "Host Guarantee & Creator Support" section.
- Email/password registration with password validation (uppercase, lowercase, minimum 6 characters) and Google authentication, powered by Better Auth.
- Full studio CRUD: add, view, update and delete listings, with image upload (imgbb) or image URL, amenities selection and a delete confirmation modal.
- Explore Studios page with search, category filtering and friendly empty states.
- Studio details page with an image gallery carousel, amenities, host details and star-rated reviews.
- Hourly booking system with a booking modal, "Pending" status, My Bookings dashboard with status badges and booking cancellation.
- **Challenge 1 (JWT security):** the JWT is minted on the server and stored in an HTTPOnly cookie; every mutation goes through a server-side proxy, and the Express API rejects unauthorized requests with `401 Unauthorized`.
- **Challenge 2 (double-booking prevention):** 15-minute time slots are reserved with a unique database index, so overlapping bookings are rejected with a clear error message.
- **Challenge 3 (theme customization):** light/dark theme toggle, saved in the browser and applied before first paint.
- Private routes protected with Next.js `proxy.js`; reloading any route keeps logged-in users signed in.
- Sonner toast notifications for all auth, CRUD and booking actions, a branded loading screen and a custom 404 page.

## Technology Stack

- **Frontend:** Next.js (App Router), JavaScript, Tailwind CSS 4, shadcn/ui, Swiper.js, Sonner
- **Authentication:** Better Auth, MongoDB Adapter, JWT (jwt plugin, verified with `jose`)
- **Backend:** Express.js, MongoDB
- **Deployment:** Vercel (client and server)

## Local Setup

1. Clone the client repository and run `npm install`.
2. Create a `.env.local` file in the client root with the variables listed below.
3. Create a Google OAuth client in Google Cloud Console and add `http://localhost:3000/api/auth/callback/google` as an authorized redirect URI.
4. Clone the server repository (https://github.com/CodesByHasan/studionest-server), run `npm install`, create a `.env` file and start it with `npm run dev`.
5. In the client, run `npm run dev` and open http://localhost:3000.

## Environment Variables

Client (`.env.local`):

```
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_SECRET=your_secret
MONGODB_URI=your_mongodb_connection_string
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
NEXT_PUBLIC_IMGBB_API_KEY=your_imgbb_api_key
```

Server (`.env`):

```
MONGODB_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:3000
PORT=8000
```

For production, set `BETTER_AUTH_URL` and `NEXT_PUBLIC_BETTER_AUTH_URL` to the deployed **client** URL, and `CLIENT_URL` on the server to the same client URL.
