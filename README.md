# CareCircle - Social Development Events Platform

CareCircle is a social development events platform where people can discover upcoming community events, join meaningful activities, and manage the events they organize.

## Live Website

Live Website: ADD_YOUR_LIVE_WEBSITE_URL_HERE

## Project Repositories

- Client Repository: https://github.com/AtaulHoqueShahi/CareCircle
- Server Repository: https://github.com/AtaulHoqueShahi/CareCircle-Server

## Key Features

- User authentication with email and password, plus Google sign-in.
- Browse upcoming social development events dynamically.
- View event details, including date, location, category, and description.
- Create and publish new community events.
- Join and leave events based on personal interest.
- View and manage events created by the logged-in user.
- Update or delete events created by the event owner.
- View all joined events in one place.
- Responsive user interface with dark and light themes.
- Protected routes and authenticated API requests.

## Technologies Used

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS
- Better Auth
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Better Auth
- JSON Web Token (JWT)

## Getting Started

Follow these steps to run the client locally.

### 1. Clone the Repository

```bash
git clone https://github.com/AtaulHoqueShahi/CareCircle.git
```

### 2. Navigate to the Project Directory

```bash
cd CareCircle
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the project root and add:

```env
NEXT_PUBLIC_AUTH_URL=http://localhost:5000
```

Make sure the CareCircle backend server is configured and running before using authentication and event-related features.

Backend environment variables and database configuration should be set up separately in the server repository.

### 5. Run the Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Project Purpose

CareCircle aims to make community participation easier by bringing social development events and interested participants together through one platform.

Users can discover opportunities, participate in events, and organize activities that contribute to their communities.

## License

This project was developed as part of the Programming Hero Mission SCIC assignment.
