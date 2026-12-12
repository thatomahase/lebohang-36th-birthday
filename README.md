# Lebohang — The Excellence Edition

A React + Vite birthday tribute celebrating Lebohang Gift Mahase's 36th birthday.

## Run locally
```bash
npm install
npm run dev
``

## Build
```bash
npm run build
``

## Deploy to Cloudflare Pages
- Connect this GitHub repository.
- Framework preset: **Vite**
- Build command: `npm run build`
- Build output directory: `dist`

## Features
- Responsive cinematic birthday tribute
- Photo gallery with local image uploads, favourites and lightbox
- Local audio-file selection and playback

## Storage note
Gallery additions and favourites are saved in the current browser's local storage. They are not shared between visitors or devices. The selected audio file is local to the current browser session. A shared gallery requires a backend/storage service such as Cloudflare R2 with a Worker and database.

The visual background images and web fonts are loaded from external providers and require an internet connection.