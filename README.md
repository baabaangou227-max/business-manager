# Business Manager

A simple business app for the Pi ecosystem. Track sales, expenses, stock and customers in π. Sign in with Pi.

## Files

- `index.html` – the app (front end)
- `server.js` – small Node.js server that verifies Pi sign-in
- `package.json` – dependencies and start command
- `listing.md` – listing text and privacy policy for the Pi submission

## Deploy on Render (free)

1. Upload all files to a new GitHub repository.
2. On render.com, create a **Web Service** from that repository.
3. Settings: Runtime `Node`, Build Command `npm install`, Start Command `npm start`.
4. Copy the HTTPS URL Render gives you.

## Register in the Pi Developer Web Console

1. Go to developers.minepi.com and create a new app.
2. Paste your Render URL.
3. Download the validation key from the console and save it as `validation-key.txt` in this folder (same level as `index.html`), then push it to GitHub.
4. Verify the URL in the console.

## Test in Sandbox

1. Keep `SANDBOX = true` in `index.html`.
2. Open the Sandbox link from the console in the Pi Browser.
3. Tap "Sign in with Pi" and check that your username appears.

## Go to Production

1. Set `SANDBOX = false` in `index.html` and push the change.
2. In the console, switch the app to Production and complete the app configuration (name, description, logo, screenshots, privacy policy). Use the text in `listing.md`.
3. Submit the Ecosystem Listing and wait for review.

## Notes

- Business data is stored in the user's browser, separated by Pi account.
- The app must be opened in the Pi Browser to sign in.
