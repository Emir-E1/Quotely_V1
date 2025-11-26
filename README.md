# Quotely - Quote Generator App

A beautiful, modern quote generator application built with React, featuring an Apple-inspired iOS design with a green theme. Discover inspiring quotes, save your favorites, and build your personal collection of wisdom.

![Quotely](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-5.4.10-646CFF?logo=vite)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

- **Random Quote Generation**: Discover inspiring quotes from a curated collection
- **Save Favorites**: Build your personal library of saved quotes
- **Beautiful UI/UX**: Apple-inspired iOS design with smooth animations
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Category System**: Quotes organized by categories (motivation, wisdom, success, life)
- **Modern Stack**: Built with React, Context API, and CSS Modules

## 🚀 Tech Stack

- **React 18.3.1** - UI library
- **React Router DOM 7.9.6** - Routing
- **Vite 5.4.10** - Build tool
- **JSON Server** - Mock API
- **CSS Modules** - Scoped styling
- **Context API** - State management

## 🎨 Design

- **Color Scheme**: iOS green theme (#34C759)
- **Typography**: Clean, modern sans-serif fonts
- **Animations**: Smooth transitions with cubic-bezier curves
- **Layout**: Card-based design with glassmorphism effects
- **Responsive**: Mobile-first approach

## 📦 Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/quotely_v1.git
cd quotely_v1
```

2. Install dependencies:

```bash
npm install
```

3. Start the JSON server (in one terminal):

```bash
npm run server
```

4. Start the development server (in another terminal):

```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:5173`

## 🏗️ Project Structure

```
quotely_v1/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── Button.jsx
│   │   ├── GenPanel.jsx
│   │   ├── GenQuote.jsx
│   │   ├── NavBar.jsx
│   │   └── ErrorMessage.jsx
│   ├── contexts/         # React Context providers
│   │   └── QuotesContext.jsx
│   ├── pages/            # Page components
│   │   ├── AppLayout.jsx
│   │   ├── SavedQuotes.jsx
│   │   └── QuotesList.jsx
│   ├── Styles/           # CSS Modules
│   │   ├── variables.css
│   │   └── *.module.css
│   └── App.jsx           # Main app component
├── data/
│   └── fakeDB.json      # Mock database
└── package.json
```

## 🎯 Key Features Implementation

### Context API State Management

- Centralized state management for quotes, saved quotes, and UI states
- Optimized with `useMemo` for performance
- Comprehensive error handling

### Quote Generation

- Random quote selection from 30+ curated quotes
- Category-based organization
- Smooth animations and transitions

### Saved Quotes

- Persistent quote collection
- Duplicate prevention
- Beautiful card-based grid layout

## 🎨 UI/UX Highlights

- **Gradient Backgrounds**: iOS-style green gradients
- **Glassmorphism**: Backdrop blur effects
- **Smooth Animations**: Hover effects and transitions
- **Responsive Grid**: Adaptive layout for saved quotes
- **Empty States**: Thoughtful empty state designs
- **Error Messages**: User-friendly error notifications

## 📱 Responsive Design

The app is fully responsive and optimized for:

- 📱 Mobile devices (320px+)
- 📱 Tablets (768px+)
- 💻 Desktop (1024px+)

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run server` - Start JSON server
- `npm run lint` - Run ESLint

## 🚀 Deployment

The app can be deployed to:

- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

Build the project:

```bash
npm run build
```

The `dist` folder will contain the production-ready files.

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

Built By Emir-E1 with ❤️ for portfolio showcase

---

**Note**: This is a portfolio project demonstrating React skills, modern UI/UX design, and best practices in web development.
