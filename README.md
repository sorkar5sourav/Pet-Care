# 🐾 Pet Care Service

A modern, full-featured pet care service platform that connects pet owners with professional veterinary services, care tips, and pet care products.

https://pet-care-shop-82807.web.app/

https://pet-care-shopa9a54.netlify.app/

## 📋 Overview

Pet Care Service is a comprehensive web application designed to help pet owners find and book veterinary services for their furry friends. The platform features an intuitive interface for browsing services, viewing vet profiles, accessing care tips, and managing user profiles.

## ✨ Key Features

### 🔐 Authentication & User Management

- **Secure Authentication**: Email/password and Google sign-in via Firebase
- **User Profile Management**: Create and update user profiles with photo uploads
- **Password Recovery**: Forgot password functionality with email reset
- **Protected Routes**: Automatic redirect to login for private pages
- **Smart Redirect**: Returns users to their intended page after login/signup

### 🏠 Homepage Features

- **Hero Slider**: Eye-catching banner with promotional content
- **Service Gallery**: Browse pet care services with detailed cards
- **Veterinary Directory**: View professional veterinarians and their profiles
- **Care Tips Section**: Access educational content for pet care
- **Brand Showcase**: Browse trusted pet care brands
- **Interactive Tabs**: Easy navigation between services, vets, and tips

### 📦 Service Details

- **Service Information**: Detailed view of each pet care service
- **Pricing Display**: Transparent pricing for all services
- **Rating System**: See service ratings from previous customers
- **Secure Booking**: Protected service details page (requires authentication)

### 👤 User Profile

- **Profile View**: Display user information and preferences
- **Profile Update**: Edit profile details including name and photo
- **Responsive Design**: Works seamlessly on all device sizes

### 🎨 UI/UX Features

- **Modern Design**: Beautiful UI with DaisyUI and Tailwind CSS
- **Loading States**: Skeleton loaders and spinners for better UX
- **Toast Notifications**: User-friendly success and error messages
- **Responsive Layout**: Mobile-first design that works on all screens
- **Smooth Animations**: Engaging transitions with React Spring

## 🛠️ Tech Stack

### Frontend

- **React 19** - Modern UI library
- **React Router v7** - Client-side routing
- **Vite** - Fast build tool and dev server

### Styling

- **Tailwind CSS 4** - Utility-first CSS framework
- **DaisyUI** - Component library built on Tailwind
- **Animate.css** - CSS animations

### Authentication & Backend

- **Firebase** - Authentication and hosting
- **Firebase Auth** - Email/password and Google OAuth

### UI Libraries

- **React Icons** - Icon library
- **React Hot Toast** - Toast notifications
- **React Spinners** - Loading indicators
- **Swiper** - Touch sliders and carousels
- **Lucide React** - Icon components

### Development Tools

- **ESLint** - Code linting
- **PostCSS** - CSS processing

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager
- Firebase account for authentication

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd Pet-care-Shop
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure Firebase**

   - Create a new Firebase project at [Firebase Console](https://console.firebase.google.com)
   - Enable Email/Password and Google authentication
   - Copy your Firebase configuration
   - Update `src/firebase.config.js` with your credentials

4. **Start the development server**

   ```bash
   npm run dev
   ```

5. **Build for production**

   ```bash
   npm run build
   ```

6. **Preview production build**
   ```bash
   npm run preview
   ```

## 📁 Project Structure

```
Pet-care-Shop/
├── public/                 # Static assets
│   ├── care-tips.json     # Care tips data
│   ├── service.json       # Services data
│   └── vets.json          # Veterinarian data
├── src/
│   ├── Components/        # Reusable components
│   │   ├── BrandSlider.jsx
│   │   ├── CareTips.jsx
│   │   ├── Footer.jsx
│   │   ├── HeroSlider.jsx
│   │   ├── Navbar.jsx
│   │   ├── ServiceCard.jsx
│   │   ├── Vets.jsx
│   │   └── ...
│   ├── context/           # React context providers
│   │   ├── AuthContext.jsx
│   │   └── AuthProvider.jsx
│   ├── firebase.config.js # Firebase configuration
│   ├── Layouts/           # Layout components
│   │   ├── AuthLayout.jsx
│   │   └── HomeLayout.jsx
│   ├── Pages/             # Page components
│   │   ├── Details.jsx
│   │   ├── Homepage.jsx
│   │   ├── LogIn.jsx
│   │   ├── LogAround.jsx  # Signup page
│   │   ├── Profile.jsx
│   │   └── ...
│   ├── routs/             # Routing configuration
│   │   ├── PrivateRoute.jsx
│   │   └── router.jsx
│   └── main.jsx           # Application entry point
└── package.json           # Project dependencies
```

## 🔑 Key Features Implementation

### Smart Route Protection

- Private routes automatically redirect unauthenticated users to login
- Preserves intended destination for post-authentication redirect
- Supports both login and signup flows with state preservation

### Authentication Flow

1. User attempts to access protected page (e.g., `/profile` or `/details/:id`)
2. `PrivateRoute` checks authentication status
3. If not logged in, redirects to `/auth/login` with `from` state
4. After successful login/signup, user is redirected to original destination
5. Supports switching between login and signup while preserving destination

## 🌐 Live Demo

Visit the live application at [your-deployed-url]

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Development

Built with ❤️ using React and modern web technologies.

---

**Note**: Make sure to configure your Firebase credentials before running the application in development or production mode.
