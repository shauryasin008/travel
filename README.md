# Atelier Bloom — Web Green sample website

This is a standalone, multi-page static website. It uses HTML, CSS and browser JavaScript with no build step, database, admin panel or API.

## Run locally

From this folder:

```powershell
py -m http.server 5173
```

Open `http://localhost:5173`.

## Deploy this website independently to Vercel

1. Push the complete `web-green-deployable` folder to a GitHub repository.
2. In Vercel, add a new project and import that repository.
3. Set **Root Directory** to `sites/salon`.
4. Choose **Other** as Framework Preset.
5. Leave Build Command and Install Command empty.
6. Set Output Directory to `.` if Vercel asks for one.
7. Deploy.

This project uses real `.html` files for its internal pages, so deep links do not need an SPA rewrite. Do not add a catch-all rewrite to `index.html`.

## Demo notice

This is fictional sample content. Forms validate locally and show a demonstration confirmation; they do not transmit or store data. Replace sample claims, contact details, prices and images with verified client content before using it for a real business.

## Images and fonts

Images and Google Fonts load from their public CDNs and require an internet connection. Replace them with licensed client photographs for production use.
