# StreamVerse | Cinematic Streaming Prototype

StreamVerse is a high-performance movie streaming platform prototype built with **Next.js 15**, **Firebase**, and **Tailwind CSS**. It provides a professional, "Netflix-style" user experience featuring real-time data integration and personalized content management.

## 🎬 Key Features

- **Dynamic Content Discovery**: Powered by the **OMDb API**, the platform fetches real-time movie data, IMDb ratings, cast details, and posters.
- **Cinematic Trailers**: Integrated with the **KinoCheck API** to provide direct access to official high-quality trailers via the "Play" button.
- **Personalized Watchlist**: Authenticated users can save movies and TV shows to their personal "My List," which is persisted in **Firebase Firestore** for offline-friendly access.
- **Secure Authentication**: Full user registration and login flows managed by **Firebase Auth**.
- **Modern UI/UX**: Built with **Shadcn UI** components, featuring a cinematic dark theme, curved layout separators, and horizontal-scrolling "Trending" rows with numerical rankings.

## 🛠️ Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS & Lucide Icons
- **Components**: Radix UI & Shadcn UI
- **Database**: Firebase Firestore
- **Auth**: Firebase Authentication
- **APIs**: OMDb API (Metadata) & KinoCheck API (Trailers)

## 🚀 Getting Started

1. **Authentication**: Create an account via the Register page to start building your personal watchlist.
2. **Browsing**: Explore trending hits and action favorites on the home screen.
3. **Details**: Click on any movie card to see an expanded view with plot summaries, cast info, and ratings.
4. **Playback**: Use the "Play" button to jump directly to official movie trailers.
