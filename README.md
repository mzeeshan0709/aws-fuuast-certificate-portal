# AWS × FUUAST Certificate Portal

A single-page certificate portal for AWS Student Builder Group at FUUAST, Islamabad.

## Local development

Install dependencies and preview the formatted source:

```powershell
npm install
npx serve .
```

Open `index.html`, or preview `src/index.html` from the local server.

## Build

The formatted editable source is [src/index.html](src/index.html). `dist/index.html` is the minified production build.

```powershell
npm run format
npm run build
npm run check
```

- `npm run format` formats `src/index.html`.
- `npm run build` creates `dist/index.html`.
- `npm run check` builds and validates embedded script syntax.

After editing the source, copy it to the repository root page before committing if `index.html` should reflect the same formatted source:

```powershell
Copy-Item src/index.html index.html -Force
```

## Deployment

The project is deployed on Vercel from the `main` branch of:

- `mzeeshan0709/aws-fuuast-certificate-portal`

[vercel.json](vercel.json) uses `npm run build` and `dist` as the deployment output directory.

Pushing commits to `main` should trigger an automatic Vercel deployment.

## Certificate behavior

- Recipient names are limited to 29 characters.
- Auto title-case is enabled by default and can be toggled.
- `?name=Full Name` pre-fills the recipient name.
- The certificate is rendered on a 1600 × 1131 canvas.
- The download action exports an HD PNG.
- LinkedIn caption copying and native sharing are supported where available.
