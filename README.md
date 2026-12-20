# AWS × FUUAST Certificate Portal

A single-page certificate portal for AWS Student Builder Group at FUUAST, Islamabad.

## Local development

Install dependencies and preview the production build:

```powershell
npm install
npx serve dist
```

Open the local URL printed by `serve`. Edit the files under `src/`, then run `npm run build` before previewing.

## Build

The editable source is under [src/](src/). `dist/` is the production build.

```powershell
npm run format
npm run build
npm run check
```

- `npm run format` formats `src/index.html`.
- `npm run build` creates `dist/index.html`.
- `npm run check` builds and validates embedded script syntax.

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
