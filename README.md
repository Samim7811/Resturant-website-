# Premium Restaurant Website Demo

A premium, responsive restaurant website built with Next.js, Tailwind CSS and Supabase-ready order/reservation endpoints.

## Features
- Editorial luxury restaurant landing page
- Responsive menu with category filters
- Interactive cart and quantity controls
- Pickup, delivery and dine-in order request form
- Table reservation request form
- Supabase database integration for orders and reservations
- Demo-friendly mode when Supabase environment variables are not configured

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Connect Supabase
1. Create a separate Supabase project for this restaurant.
2. Open the Supabase SQL Editor and run `supabase/schema.sql`.
3. Copy the project URL and anon/publishable key into `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY
```

4. Restart the Next.js server.

Public visitors can submit new orders and reservation requests. The schema intentionally does not expose customer records for public reading. Build and secure an authenticated staff dashboard before granting restaurant staff access to view or update customer data.

## Before using for a real restaurant
- Replace the demo brand, menu, prices, photos, address and opening hours.
- Configure real delivery/tax rules and payment provider.
- Add authenticated admin pages and staff authorization.
- Add reservation capacity/table availability checks to prevent double booking.
- Review privacy, consent and local tax requirements.
- Replace demo menu content with the restaurant's approved menu.

## Notes
The displayed menu, prices, restaurant name and contact information are sample demo content. Reservation requests are requests, not confirmed bookings. Payment processing is not enabled.
