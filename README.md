# WorkCafés — Remote Work Café Discovery Directory

A responsive web directory for remote workers, freelancers and students to find laptop-friendly cafés. Search by name, address or neighborhood, filter by Wi-Fi speed, power outlets, noise and late-night hours, open a café profile with a Google Maps link, save favorites across devices, and add new cafés.

## Stack

- React 18, TypeScript (strict), Vite
- Tailwind CSS with dark mode, lucide-react icons
- React Router (`/` and `/cafe/:id`)
- Firebase Authentication (Google) and Cloud Firestore, with a localStorage fallback so the app works offline or signed out
- Yarn

## Run it

```bash
yarn install
yarn dev
```

Open http://localhost:5173. Without Firebase keys the app runs in local mode: bookmarks and submitted cafés are stored in the browser.

## Enable Firebase sync

1. Create a Firebase project and add a web app.
2. Enable Google as a sign-in provider under Authentication.
3. Create a Firestore database.
4. Copy `.env.example` to `.env` and fill in the values.
5. Publish the rules in `firestore.rules`.

Signed-in users get bookmarks synced across devices (`users/{uid}`) and community cafés saved to the `cafes` collection.

## Build and deploy

```bash
yarn build
yarn preview
```

`public/_redirects` makes client-side routes work on Netlify. On other hosts, route all paths to `index.html`.

## Project structure

```
src/
  components/   Header, CafeCard, WorkMeter, SubmitCafeModal, EmptyState
  context/      Auth, Cafes, Bookmarks providers
  data/         Sample cafés
  lib/          Firebase setup, scoring and filtering, storage, theme
  pages/        Home, CafeDetail, NotFound
```

## Notes

`src/data/cafes.ts` holds 20 places from the Smileys Cowork Places Google Maps list. Wi-Fi speed, outlets, noise and hours are not in that list, so those places show "Not rated yet" until you add the values. Neighborhoods are filled in only where the place name states one; the rest are set to "Istanbul".
# workcafes
# workcafes
