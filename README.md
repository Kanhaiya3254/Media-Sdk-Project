# Media SDK Project

A modular React-based Media SDK that integrates with the Pexels API to provide media search, curated content, event tracking, and reusable React UI components.

## 🚀 Features

### Media Core SDK

- Pexels API integration
- Search photos
- Fetch curated photos
- Built-in caching
- View event tracking
- Download event tracking
- Event subscription and cleanup

### React SDK

- `useMedia` React hook
- Media SDK initialization
- Search and curated media access
- View and download actions
- Event handling

### React UI Components

- Responsive media `Grid`
- `Lightbox` media preview
- `ReelSwiper` vertical media viewer
- Scroll-based active item detection
- Loading state support

### Demo Web App

The demo application demonstrates:

- Photo search
- Curated photos
- Responsive photo grid
- Image preview using Lightbox
- Download action
- Reel-style media browsing
- View/download event tracking

## 🏗️ Project Structure

```text
media-sdk-project/
├── apps/
│   └── web-app/
│       ├── src/
│       │   ├── App.tsx
│       │   ├── main.tsx
│       │   └── ...
│       ├── .env
│       └── package.json
│
├── packages/
│   ├── media-core/
│   │   ├── src/
│   │   │   ├── api/
│   │   │   ├── core/
│   │   │   ├── events/
│   │   │   └── index.ts
│   │   └── package.json
│   │
│   ├── media-react/
│   │   ├── src/
│   │   │   ├── index.ts
│   │   │   └── useMedia.ts
│   │   └── package.json
│   │
│   └── media-ui-react/
│       ├── src/
│       │   ├── components/
│       │   │   ├── Grid.tsx
│       │   │   ├── Lightbox.tsx
│       │   │   └── ReelSwiper.tsx
│       │   └── index.tsx
│       └── package.json
│
├── .gitignore
└── README.md
```

## 🛠️ Tech Stack

- React
- TypeScript
- Vite
- Pexels API
- Node.js / npm
- CSS
- Git / GitHub

## 🔑 Environment Variables

Create a `.env` file inside:

```text
apps/web-app/
```

Add:

```env
VITE_PEXELS_API_KEY=YOUR_PEXELS_API_KEY
```

Never commit the `.env` file to GitHub.

## ▶️ Running the Project

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd media-sdk-project
```

### 2. Install dependencies

Install dependencies for the required packages.

```bash
cd packages/media-core
npm install
npm run build
```

Then:

```bash
cd ../media-react
npm install
npm run build
```

Then:

```bash
cd ../media-ui-react
npm install
npm run build
```

### 3. Configure API key

```bash
cd ../../apps/web-app
```

Create `.env`:

```env
VITE_PEXELS_API_KEY=YOUR_PEXELS_API_KEY
```

### 4. Start the demo application

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:5173
```

## 📦 Production Build

From the web application directory:

```bash
npm run build
```

The production build is generated inside:

```text
apps/web-app/dist/
```

## 📡 API

This project uses the Pexels API for retrieving photo data.

Supported operations:

- Search photos
- Get curated photos

The API key is supplied through an environment variable and is not committed to source control.

## 🎯 Event Tracking

The Media Core SDK exposes media events:

```ts
media.on("view", callback);
media.on("download", callback);
```

Events can be cleaned up using:

```ts
media.off("view", callback);
media.off("download", callback);
```

## 🧩 React Hook

The React package exposes:

```ts
const media = useMedia(apiKey);
```

Available operations include:

```ts
media.search();
media.curated();
media.view();
media.download();
```

## 🎨 UI Components

### Grid

Displays media items in a responsive grid and supports loading-more callbacks.

### Lightbox

Provides an accessible full-screen media preview with Escape-key support.

### ReelSwiper

Provides a vertically scrollable, snap-based media browsing experience and reports the active item.

## 🔒 Security

- API keys are stored using environment variables.
- `.env` is excluded through `.gitignore`.
- Secrets should never be committed to the repository.

## 📌 Current Status

Core Media SDK functionality and demo integration are implemented and working.

Implemented:

- Media Core SDK
- Pexels integration
- React hook
- Grid
- Lightbox
- ReelSwiper
- Search
- Curated media
- View/download events
- Environment configuration
- Production build

Future improvements:

- Pagination / Load More integration
- Advanced error states
- UI refinements
- Automated tests
- Additional documentation
- Package publishing configuration

## 👨‍💻 Author

Kanhaiya Kumar

Built as a Media SDK technical assignment.
