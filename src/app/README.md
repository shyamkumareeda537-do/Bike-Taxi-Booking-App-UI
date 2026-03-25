# QuickRide - Bike Taxi Booking App

A modern, mobile-first bike taxi booking application similar to Rapido, built with React, TypeScript, and Tailwind CSS.

## Features

### Complete User Flow with 12 Screens:

1. **Splash Screen** - Animated logo with tagline and loading indicator
2. **Login/Signup Screen** - Phone number + OTP verification with Google login option
3. **Home Screen** - Interactive map with location, ride type selection (Bike/Auto/Cab), bottom navigation
4. **Location Selection** - Pickup/drop location with recent locations and map preview
5. **Ride Selection** - Compare different ride options with pricing and ETA
6. **Searching Ride** - Animated searching state with cancel option
7. **Driver Assigned** - Driver details, bike info, call/chat buttons, live OTP
8. **Ride in Progress** - Real-time tracking simulation, trip details, SOS button
9. **Payment Screen** - Multiple payment methods (UPI/Wallet/Card/Cash), fare breakdown
10. **Rating & Feedback** - Star rating, badges, comment box
11. **Ride History** - List of past rides with details
12. **Profile Screen** - User info, settings, logout

## Design Principles

- **Material Design** - Following Google's Material Design guidelines
- **Color Scheme** - Yellow (#FACC15) and Black with white background
- **Mobile-First** - Optimized for mobile devices
- **Smooth Animations** - Using Motion (Framer Motion) for fluid interactions
- **Clean UI** - Minimal, user-friendly interface

## Navigation Flow

```
Splash → Login → Home → Location → Ride Selection → Searching → 
Driver Assigned → Ride Progress → Payment → Rating → Home
```

Bottom navigation allows quick access to Home, Rides (history), and Profile.

## Tech Stack

- React 18
- TypeScript
- Tailwind CSS v4
- React Router v7
- Motion (Framer Motion)
- Lucide React Icons
- Radix UI Components
