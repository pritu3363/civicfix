# CivicFix — City Problem Tracker (Next.js)

## Run it
1. Install Node.js 20.9 or newer.
2. Unzip, open a terminal in the `civicfix` folder.
3. `npm install`
4. `npm run dev` then open http://localhost:3000

For a faster live version: `npm run build` then `npm start`.

## Turn on Google login
1. In Google Cloud Console (console.cloud.google.com), create a project.
2. Set up the OAuth consent screen, then create an OAuth client ID of type "Web application".
3. Add the authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
4. Copy `.env.example` to `.env.local` and paste the client ID, secret and a long random NEXTAUTH_SECRET.
5. Restart the server.

When you deploy, set NEXTAUTH_URL to your domain and add its redirect URI too.

## Important: this is a demo version
- Reports, votes and comments are saved in your own browser only. Other users cannot see them.
- Anyone can enter the demo login with any name.
- Anyone logged in can change a report's status.
- Before real public use: add a database (MongoDB or Supabase), admin roles, and remove the demo login.
- Sample reports are made up. Change the map's starting city in `components/MapView.js`.
- The map needs internet (OpenStreetMap tiles; check their usage policy before heavy traffic).

## Apni details aur photos
- Email, phone, address: `lib/site.js` mein badliye (abhi placeholder hain).
- Photos: `lib/photos.js`. Ye Wikimedia Commons se internet ke through load hoti hain. Apni photo lagani ho to use `public/` mein rakhein aur `src` mein "/meri-photo.jpg" likhein.
