# CS-465

## Travlr Getaways

A full stack MEAN application for a travel company. The project has a customer-facing website rendered by Express and a single-page admin application built with Angular. Both front ends share one REST API backed by MongoDB.

### Project Structure

| Folder | Purpose |
|---|---|
| app_server | Express routes, controllers, and Handlebars (.hbs) views for the customer site |
| app_api | REST API, Mongoose models, Passport configuration, and JWT middleware |
| app_admin | Angular single-page application for administrators |

### Tech Stack

- MongoDB with Mongoose
- Express and Node.js
- Angular 18 with Bootstrap 5
- Passport (local strategy) and JSON Web Tokens

### Running the Project

Node 20 or 22 is recommended, since Angular 18 does not support newer major versions.

```bash
# backend and customer site
npm install
npm start

# admin SPA, in a second terminal
cd app_admin
npm install
ng serve
```

The Express app listens on http://localhost:3000 and the admin SPA on http://localhost:4200. MongoDB needs to be running locally, and the seed script in app_api/models loads the starting trips. A .env file in the project root must define JWT_SECRET.

### API Endpoints

| Method | URL | Access |
|---|---|---|
| GET | /api/trips | Public |
| GET | /api/trips/:tripCode | Public |
| POST | /api/trips | Token required |
| PUT | /api/trips/:tripCode | Token required |
| DELETE | /api/trips/:tripCode | Token required |
| POST | /api/register | Public |
| POST | /api/login | Public |

### Architecture

**Frontend types.** The project uses three styles of front end. The Express site renders Handlebars templates on the server and sends finished HTML for every request. That approach loads fast, is simple, and suits public pages that need to be indexed by search engines. Plain JavaScript and Bootstrap scripts add small bits of behavior in the browser, but the server still