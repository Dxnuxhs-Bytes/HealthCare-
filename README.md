# Healthcare Website

A full-stack healthcare website with doctor information, appointment booking, and informational pages.

## Project Structure

- `Frontend/` — Website pages, JavaScript, CSS, and images.
- `Backend/` — Node.js, Express, and MongoDB application.
- `Backend/models/` — Appointment data model.
- `Backend/routes/` — Appointment API routes.

## Website Pages

- Home
- About
- Doctors
- Appointment
- Contact

## Technology Stack

- HTML, CSS, JavaScript
- Node.js
- Express
- MongoDB
- Mongoose

## Local Setup

1. Install Node.js.
2. Install MongoDB or configure a MongoDB connection.
3. Open the `Backend` directory.
4. Install dependencies:

   `npm ci`

5. Configure the `MONGODB_URI` environment variable.
6. Start the application:

   `npm start`

## Render Deployment

Configure a Render Web Service with:

- Root Directory: leave blank
- Build Command: `cd Backend && npm ci`
- Start Command: `cd Backend && npm start`
- Health Check Path: `/api/health`

Set `MONGODB_URI` in Render's environment settings. Use a dedicated MongoDB Atlas application user and a separate demo database.

## Demo Data and Privacy

Use synthetic demonstration data only. Do not enter real patient information or publish database credentials.

Environment files and installed dependencies should not be committed to GitHub.
