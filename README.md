# Netflix Clone 🎬

A responsive Netflix clone built with **React + Vite + TMDB API** featuring trailer playback and hover effects.

**🔗 Live Demo**: [https://netfilx-react-dwjo3zgkv-anaswars-projects.vercel.app/](https://netfilx-react-dwjo3zgkv-anaswars-projects.vercel.app/)

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:5173`

## 📱 Features
- Horizontal scrollable movie rows
- YouTube trailer playback on poster click
- Netflix-style hover effects (scale + shadow)
- Responsive design (small/large posters)
- Dynamic content from TMDB API

## 📂 Folder Structure

```
netflix-clone/
├── public/
│   └── index.html
├── src/
│   ├── App.jsx                 # Main App
│   ├── constants/
│   │   └── constants.js        # API_KEY, imageUrl
│   ├── components/
│   │   ├── banner/
│   │   │   ├── Banner.jsx
│   │   │   └── Banner.css
│   │   ├── navbar/
│   │   │   ├── Navbar.jsx
│   │   │   └── Navbar.css  
│   │   └── rowpost/
│   │       ├── RowPost.jsx
│   │       └── RowPost.css
│   └── urls.jsx                # API endpoints
├── package.json
├── vite.config.js
└── .env                       # API keys (gitignore)
```

## 🛠 NPM Packages Used

```bash
npm install react-youtube      # YouTube trailers
npm install axios              # TMDB API calls
```

## 🔧 Environment Setup

1. Create `.env` file:
```env
VITE_TMDB_API_KEY=your_tmdb_api_key
VITE_IMAGE_URL=https://image.tmdb.org/t/p/w500/
```

2. Add to `.gitignore`:
```
.env
```

## 📡 API Endpoints (urls.jsx)

```js
export const originals = `discover/tv?api_key=${API_KEY}&with_networks=213`
export const action = `discover/movie?api_key=${API_KEY}&with_genres=28`
```

## 🚀 Deployed on Vercel

 **Live**: [https://netfilx-react-dwjo3zgkv-anaswars-projects.vercel.app/](https://netfilx-react-dwjo3zgkv-anaswars-projects.vercel.app/)

**Deployment Steps:**
1. Push to GitHub 
2. Connect repo to Vercel
3. Add Environment Variables in Vercel dashboard:
   - `VITE_TMDB_API_KEY`
   

## 📚 Key Components

- **App.jsx** - Layout container
- **RowPost.jsx** - Movie rows + trailer modal
- **Banner.jsx** - Hero section  
- **Navbar.jsx** - Navigation bar

***

**React project** with proper security (env vars), error handling, and Netflix UI effects.

