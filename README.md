# Nyano Hostel Booking

Nyano is a React/Vite frontend with an Express and PostgreSQL API. It includes registration and login, protected pages, and a hostel directory that admins can manage with create, read, update, and delete operations.

## Requirements

- Node.js 20.19+ or 22.12+
- PostgreSQL

## Configure and run

1. In `nyano-backend`, copy `.env.example` to `.env` and set the PostgreSQL connection values, a private `JWT_SECRET`, and the initial `ADMIN_*` account values. `DB_USER` must be able to create the configured database, because startup creates it when it does not exist.
2. In `frontend`, copy `.env.example` to `.env` if the API is not at `http://localhost:8000/api`.
3. Install dependencies and start each app in a separate terminal:

   ```sh
   cd nyano-backend
   npm install
   npm run dev
   ```

   ```sh
   cd frontend
   npm install
   npm run dev
   ```

Open the Vite URL, normally `http://localhost:5173`. The API listens on port 8000 by default. On first startup it creates the users and hostels tables, adds the sample hostel records if the directory is empty, and creates the configured admin if that email/username is not already registered. Admin credentials are read only from the backend environment; public registration cannot create an admin.

## Access control

Any signed-in user can view the hostel directory. Only an authenticated `admin` can create, edit, or delete hostels. The API enforces this with `protect` and `authorize("admin")`; hiding management controls in the frontend is only a usability aid.

## Checks

Run `npm run build` and `npm run lint` from `frontend`. The backend can be started with `npm run dev`; it requires a reachable PostgreSQL server and the `.env` settings above.
